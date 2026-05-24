# Contributing to OpenAI Fine-Tuning Platform

Thank you for your interest in contributing! This guide will help you get started.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other contributors

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/yourusername/ai-fine-tune-model/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (OS, browser, versions)

### Suggesting Features

1. Check existing issues and discussions
2. Create a new issue with:
   - Clear use case
   - Proposed solution
   - Potential alternatives
   - Any relevant examples

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/ai-fine-tune-model.git
   cd ai-fine-tune-model
   ```

2. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the code style
   - Add tests if applicable
   - Update documentation
   - Keep commits atomic and well-described

4. **Test your changes**
   ```bash
   # Backend
   cd backend
   pytest  # (when tests are added)
   
   # Frontend
   cd frontend
   npm run lint
   npm run build
   ```

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```
   
   Follow [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat:` new feature
   - `fix:` bug fix
   - `docs:` documentation changes
   - `style:` formatting, missing semicolons, etc.
   - `refactor:` code restructuring
   - `test:` adding tests
   - `chore:` maintenance tasks

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill in the PR template
   - Link any related issues

## Development Setup

### Prerequisites
- Node.js 18+
- Python 3.11+
- Git

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend Setup
```bash
cd frontend
npm install
```

### Running Locally
See [QUICKSTART.md](QUICKSTART.md) for detailed instructions.

## Code Style

### Frontend (TypeScript/React)
- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Keep components small and focused
- Use meaningful variable names
- Add JSDoc comments for complex logic

### Backend (Python)
- Follow PEP 8 style guide
- Use type hints
- Keep functions focused (single responsibility)
- Add docstrings to functions and classes
- Use async/await for I/O operations

### General
- Write self-documenting code
- Add comments for complex logic only
- Keep lines under 100 characters
- Use consistent naming conventions

## Testing Guidelines

### Frontend Testing (when implemented)
- Unit tests for utilities
- Component tests with React Testing Library
- Integration tests for workflows
- E2E tests for critical paths

### Backend Testing (when implemented)
- Unit tests for services
- Integration tests for API endpoints
- Mock OpenAI API calls
- Test error handling

## Documentation

When adding features:
- Update README.md if user-facing
- Add JSDoc/docstrings for code
- Update API documentation
- Add usage examples
- Update DEPLOYMENT.md if needed

## Review Process

1. **Automated Checks**
   - Linting passes
   - Build succeeds
   - Tests pass (when implemented)

2. **Code Review**
   - Maintainer reviews code
   - Feedback provided
   - Changes requested if needed

3. **Merge**
   - PR approved by maintainer
   - Squash and merge to main
   - Automatic deployment triggered

## Project Structure

```
ai-fine-tune-model/
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── hooks/         # Custom hooks
│   │   ├── services/      # API client
│   │   ├── store/         # State management
│   │   └── types/         # TypeScript types
│   └── public/            # Static assets
│
├── backend/
│   └── app/
│       ├── models/        # Pydantic schemas
│       ├── routers/       # API endpoints
│       ├── services/      # Business logic
│       └── middleware/    # Auth, CORS, etc.
│
└── docs/                  # Documentation
```

## Areas for Contribution

### High Priority
- [ ] Add comprehensive tests
- [ ] Improve error handling
- [ ] Add request rate limiting
- [ ] Implement streaming chat
- [ ] Add batch operations

### Medium Priority
- [ ] Model comparison feature
- [ ] Training data versioning
- [ ] Export/import functionality
- [ ] Search and filtering
- [ ] Analytics dashboard

### Low Priority
- [ ] Keyboard shortcuts
- [ ] Multiple LLM provider support
- [ ] Template library
- [ ] Webhook notifications
- [ ] Email alerts

## Questions?

- Create a [Discussion](https://github.com/yourusername/ai-fine-tune-model/discussions)
- Comment on an existing Issue
- Reach out to maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing! 🎉
