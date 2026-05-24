import { useQuery, useMutation } from '@tanstack/react-query'
import { getFineTuningJob, listFineTuningEvents, cancelFineTuningJob } from '@/services/api'
import { toast } from 'sonner'
import {
  CheckCircle2,
  XCircle,
  Clock,
  Loader2,
  AlertCircle,
  StopCircle,
} from 'lucide-react'

interface JobMonitorProps {
  jobId: string
}

export default function JobMonitor({ jobId }: JobMonitorProps) {
  const { data: job, refetch } = useQuery({
    queryKey: ['fineTuningJob', jobId],
    queryFn: () => getFineTuningJob(jobId),
    refetchInterval: 30000, // Poll every 30 seconds
  })

  const { data: events } = useQuery({
    queryKey: ['fineTuningEvents', jobId],
    queryFn: () => listFineTuningEvents(jobId),
    refetchInterval: 30000,
  })

  const cancelMutation = useMutation({
    mutationFn: () => cancelFineTuningJob(jobId),
    onSuccess: () => {
      toast.success('Job cancelled successfully')
      refetch()
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Failed to cancel job')
    },
  })

  if (!job) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    )
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'succeeded':
        return <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
      case 'failed':
      case 'cancelled':
        return <XCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
      case 'running':
      case 'validating_files':
        return <Loader2 className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-spin" />
      default:
        return <Clock className="w-8 h-8 text-gray-600 dark:text-gray-400" />
    }
  }

  const canCancel = job.status === 'running' || job.status === 'validating_files'

  return (
    <div className="space-y-6">
      {/* Job Status Card */}
      <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            {getStatusIcon(job.status)}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Job Status: {job.status}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-mono mt-1">
                {job.id}
              </p>
            </div>
          </div>
          {canCancel && (
            <button
              onClick={() => cancelMutation.mutate()}
              disabled={cancelMutation.isPending}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
            >
              <StopCircle className="w-4 h-4" />
              Cancel Job
            </button>
          )}
        </div>

        {/* Job Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Base Model</div>
            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {job.model}
            </div>
          </div>
          <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Training File</div>
            <div className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
              {job.training_file}
            </div>
          </div>
          <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Trained Tokens</div>
            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {job.trained_tokens?.toLocaleString() || '-'}
            </div>
          </div>
          <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Created At</div>
            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {new Date(job.created_at * 1000).toLocaleString()}
            </div>
          </div>
        </div>

        {/* Fine-Tuned Model */}
        {job.fine_tuned_model && (
          <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <div className="text-sm font-semibold text-green-900 dark:text-green-100 mb-1">
              Fine-Tuned Model Ready!
            </div>
            <div className="text-sm text-green-800 dark:text-green-200 font-mono">
              {job.fine_tuned_model}
            </div>
          </div>
        )}

        {/* Error */}
        {job.error && (
          <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-red-900 dark:text-red-100 mb-1">
                  Error Occurred
                </div>
                <div className="text-sm text-red-800 dark:text-red-200">
                  {JSON.stringify(job.error)}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Training Events */}
      <div className="card-gradient rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Training Events
        </h3>
        {events && events.length > 0 ? (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {events.map((event: any, idx: number) => (
              <div
                key={idx}
                className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="text-sm text-gray-900 dark:text-gray-100">
                      {event.message}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {new Date(event.created_at * 1000).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400 py-8">
            <Clock className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm">No events yet</p>
          </div>
        )}
      </div>
    </div>
  )
}
