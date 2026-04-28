type Props = {
  fromName: string
  message: string
}

export function TextBubble({ fromName, message }: Props) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-parchment-50 p-6">
      <p className="mb-3 text-xs uppercase tracking-[0.2em] text-ink-50">
        If they texted you
      </p>
      <div className="flex flex-col gap-1">
        <span className="text-xs text-ink-50">{fromName}</span>
        <div className="self-start max-w-[85%] rounded-2xl rounded-tl-sm bg-ink px-4 py-3 text-parchment">
          {message}
        </div>
        <span className="self-start text-[10px] text-ink-50">Delivered · just now</span>
      </div>
    </div>
  )
}
