from openai import OpenAI
from typing import List, Dict
from app.models.schemas import TrainingFormat, TrainingExample, Message
import json


class DataGeneratorService:
    """Service for generating synthetic training data using OpenAI."""
    
    def __init__(self, api_key: str):
        self.client = OpenAI(api_key=api_key)
    
    def _get_system_prompt(self, format: TrainingFormat) -> str:
        """Get the system prompt based on the training format."""
        prompts = {
            TrainingFormat.CHAT_COMPLETION: (
                "You are a training data generator. Generate diverse, high-quality conversation examples "
                "in the format of system, user, and assistant messages. Each example should be realistic "
                "and demonstrate the desired behavior."
            ),
            TrainingFormat.INSTRUCTION_FOLLOWING: (
                "You are a training data generator. Generate diverse instruction-following examples "
                "where the user gives an instruction and the assistant follows it precisely."
            ),
            TrainingFormat.QA: (
                "You are a training data generator. Generate diverse question-answer pairs "
                "that are accurate, informative, and well-structured."
            ),
        }
        return prompts.get(format, prompts[TrainingFormat.CHAT_COMPLETION])
    
    def _build_generation_prompt(
        self, context: str, num_examples: int, format: TrainingFormat
    ) -> str:
        """Build the prompt for generating training data."""
        format_examples = {
            TrainingFormat.CHAT_COMPLETION: '''
Example format for each item:
{"messages": [{"role": "system", "content": "You are a helpful assistant."}, {"role": "user", "content": "What is X?"}, {"role": "assistant", "content": "X is..."}]}
''',
            TrainingFormat.INSTRUCTION_FOLLOWING: '''
Example format for each item:
{"messages": [{"role": "user", "content": "Write a summary of..."}, {"role": "assistant", "content": "Here is the summary..."}]}
''',
            TrainingFormat.QA: '''
Example format for each item:
{"messages": [{"role": "user", "content": "What is X?"}, {"role": "assistant", "content": "X is..."}]}
''',
        }
        
        return f"""Generate {num_examples} diverse training examples based on this context: {context}

{format_examples[format]}

Requirements:
- Generate exactly {num_examples} examples
- Make each example unique and diverse
- Ensure high quality and accuracy
- Each example must have a "messages" array
- Follow the exact format shown above

Return your response as a JSON object with an "examples" key containing the array of training examples.
Example response structure:
{{
  "examples": [
    {{"messages": [...]}},
    {{"messages": [...]}}
  ]
}}"""
    
    async def generate_training_data(
        self, context: str, num_examples: int, format: TrainingFormat
    ) -> tuple[List[TrainingExample], int, float]:
        """
        Generate synthetic training data using GPT-4.
        Returns: (examples, total_tokens, estimated_cost)
        """
        system_prompt = self._get_system_prompt(format)
        user_prompt = self._build_generation_prompt(context, num_examples, format)
        
        response = self.client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            temperature=0.8,
            max_tokens=4000,
            response_format={"type": "json_object"}
        )
        
        content = response.choices[0].message.content
        total_tokens = response.usage.total_tokens
        
        # Parse the JSON response
        try:
            # Try to parse directly
            data = json.loads(content)
            
            # Handle case where response is wrapped in an object
            if isinstance(data, dict) and "examples" in data:
                examples_data = data["examples"]
            elif isinstance(data, dict) and "data" in data:
                examples_data = data["data"]
            elif isinstance(data, list):
                examples_data = data
            else:
                # If it's a dict with other keys, try to find the array
                for key, value in data.items():
                    if isinstance(value, list) and len(value) > 0:
                        examples_data = value
                        break
                else:
                    raise ValueError("Could not find training examples array in response")
            
            examples = [TrainingExample(**example) for example in examples_data]
            
        except json.JSONDecodeError as e:
            # Try to extract JSON from markdown code blocks
            import re
            json_match = re.search(r'```(?:json)?\s*(\[.*?\])\s*```', content, re.DOTALL)
            if json_match:
                try:
                    data = json.loads(json_match.group(1))
                    examples = [TrainingExample(**example) for example in data]
                except:
                    raise ValueError(f"Failed to parse generated data: {str(e)}. Content: {content[:200]}")
            else:
                raise ValueError(f"Failed to parse generated data: {str(e)}. Content: {content[:200]}")
        except Exception as e:
            raise ValueError(f"Failed to process generated data: {str(e)}")
        
        # Estimate cost (GPT-4o-mini pricing: $0.150/1M input, $0.600/1M output)
        input_tokens = response.usage.prompt_tokens
        output_tokens = response.usage.completion_tokens
        estimated_cost = (input_tokens * 0.150 / 1_000_000) + (output_tokens * 0.600 / 1_000_000)
        
        return examples, total_tokens, estimated_cost
