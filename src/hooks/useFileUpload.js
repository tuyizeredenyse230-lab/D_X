import { useCallback, useState } from 'react'

export function useFileUpload(initial = []) {
  const [files, setFiles] = useState(initial)
  const [error, setError] = useState('')

  const addFiles = useCallback((incoming, filter, multiple = true) => {
    const list = [...incoming]
    const valid = list.filter(filter)
    if (!multiple) setFiles(valid.slice(0, 1))
    else setFiles((current) => [...current, ...valid])
    if (valid.length !== list.length) setError('common.uploadRejected')
    else setError('')
  }, [])

  const removeFile = useCallback((index) => setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index)), [])
  const reorder = useCallback((from, to) => setFiles((current) => {
    const next = [...current]
    const [item] = next.splice(from, 1)
    next.splice(to, 0, item)
    return next
  }), [])
  const reset = useCallback(() => { setFiles([]); setError('') }, [])
  return { files, error, setError, addFiles, removeFile, reorder, reset, setFiles }
}
