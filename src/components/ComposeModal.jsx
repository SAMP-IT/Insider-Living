import { useState } from 'react'
import { X } from 'lucide-react'

const tagOptions = ['Review', 'Question', 'Rent', 'Management', 'Noise', 'Amenities', 'Maintenance', 'Security', 'Fees']

export default function ComposeModal({ buildingName, onClose, onSubmit }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [selectedTags, setSelectedTags] = useState([])

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim() && body.trim()) {
      onSubmit({ title, body, tags: selectedTags })
    }
  }

  return (
    <div className="modal-overlay compose-modal" onClick={onClose}>
      <div className="modal" style={{ maxWidth: '600px' }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={18} />
        </button>

        <h2>New Post</h2>
        <p>Posting anonymously in <strong>{buildingName}</strong></p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="compose-title-input"
            placeholder="Post title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            className="compose-body-input"
            placeholder="Share your experience, ask a question, or warn others..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />

          <div className="compose-footer">
            <div className="compose-tags">
              {tagOptions.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`compose-tag ${selectedTags.includes(tag) ? 'selected' : ''}`}
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginTop: 'var(--space-5)' }}
          >
            Post Anonymously
          </button>
        </form>
      </div>
    </div>
  )
}
