import { useAppState } from '../context/AppState'

export function ToastStack() {
  const { toasts, dismissToast } = useAppState()
  if (!toasts.length) return null
  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((t) => (
        <button key={t.id} type="button" className="toast" onClick={() => dismissToast(t.id)}>
          {t.message}
        </button>
      ))}
    </div>
  )
}
