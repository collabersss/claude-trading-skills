import { Instagram, Send } from 'lucide-react'

function VkIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.8 17.5c-5.5 0-8.6-3.8-8.7-10h2.7c.1 4.6 2.1 6.5 3.7 6.9V7.5h2.6v3.9c1.6-.2 3.2-2 3.8-3.9h2.5c-.4 2.4-2.2 4.2-3.4 4.9 1.3.6 3.3 2.1 4.1 5.1h-2.8c-.6-1.9-2.1-3.4-4.2-3.6v3.6h-.3z" />
    </svg>
  )
}

const map = { instagram: Instagram, telegram: Send, vk: VkIcon }

export default function SocialIcon({ id, className = 'h-5 w-5' }) {
  const Icon = map[id] || Send
  return <Icon className={className} strokeWidth={1.7} />
}
