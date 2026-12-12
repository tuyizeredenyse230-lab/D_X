import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, RotateCcw, RotateCw, Trash2 } from 'lucide-react'
import FileUploader from '../components/FileUploader'
import ProgressBar from '../components/ProgressBar'
import DownloadButton from '../components/DownloadButton'
import ToolShell from './ToolShell'
import { formatFileSize } from '../utils/formatFileSize'
import { createPdfGroups, createPdfZip, parsePageRanges, renderPdfThumbnails, rotatePdf } from '../services/pdfPageService'
import { errorMessage, localizeError, resolveMessage, translatedMessage } from '../i18n/errors'

const MAX_FILE_SIZE = 100 * 1024 * 1024

function makeGroups(numbers, size) {
  const groups = []
  for (let index = 0; index < numbers.length; index += size) {
    groups.push(numbers.slice(index, index + size))
  }
  return groups
}

function getRangeGroups(value, pageCount) {
  const ranges = value.trim().split(/[;\n]+/).map((range) => range.trim()).filter(Boolean)
  if (!ranges.length) throw new Error('Enter at least one page range, such as 1-3; 4-6.')
  return ranges.map((range) => parsePageRanges(range, pageCount))
}

export default function PdfPageTool({ mode, title, description, accent }) {
  const { t } = useTranslation()
  const [file, setFile] = useState(null)
  const [pageCount, setPageCount] = useState(0)
  const [thumbnails, setThumbnails] = useState([])
  const [loading, setLoading] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [busy, setBusy] = useState(false)
  const [progress, setProgress] = useState(0)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('error')
  const [result, setResult] = useState(null)
  const [selected, setSelected] = useState(() => new Set())
  const [deleted, setDeleted] = useState(() => new Set())
  const [rotations, setRotations] = useState([])
  const [order, setOrder] = useState([])
  const [splitMode, setSplitMode] = useState('ranges')
  const [splitRanges, setSplitRanges] = useState('')
  const [groupSize, setGroupSize] = useState(2)
  const [customRange, setCustomRange] = useState('')
  const [separatePages, setSeparatePages] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    let active = true
    const controller = new AbortController()
    if (!file) return undefined

    renderPdfThumbnails(file, setLoadingProgress, controller.signal)
      .then(({ pageCount: count, thumbnails: rendered }) => {
        if (!active) {
          rendered.forEach(({ url }) => URL.revokeObjectURL(url))
          return
        }
        setPageCount(count)
        setThumbnails(rendered)
        setOrder(Array.from({ length: count }, (_, index) => index + 1))
        setRotations(Array(count).fill(0))
      })
      .catch((error) => {
          if (active) {
            setMessageType('error')
            setMessage(errorMessage(error, 'errors.couldNotOpen'))
          }
      })
      .finally(() => { if (active) setLoading(false) })

    return () => {
      active = false
      controller.abort()
    }
  }, [file])

  useEffect(() => () => {
    thumbnails.forEach(({ url }) => URL.revokeObjectURL(url))
  }, [thumbnails])

  const activePages = useMemo(() => {
    const numbers = mode === 'reorder' ? order : Array.from({ length: pageCount }, (_, index) => index + 1)
    return mode === 'delete' ? numbers.filter((number) => !deleted.has(number)) : numbers
  }, [deleted, mode, order, pageCount])

  let rangePages = []
  let rangeError = ''
  if (mode === 'extract' && customRange.trim() && pageCount) {
    try { rangePages = parsePageRanges(customRange, pageCount) }
    catch (error) { rangeError = localizeError(t, error, 'errors.processing') }
  }
  const highlighted = mode === 'extract' && customRange.trim() && !rangeError
    ? new Set(rangePages)
    : selected

  const handleFiles = (files) => {
    const incoming = [...files]
    if (!incoming.length) return
    if (busy) {
      setMessageType('error')
      setMessage(translatedMessage('toolPages.waitForProcessing'))
      return
    }
    const next = incoming[0]
    if (next.size > MAX_FILE_SIZE) {
      setFile(null)
      setPageCount(0)
      setThumbnails([])
      setLoading(false)
      setResult(null)
      setMessageType('error')
      setMessage(translatedMessage('toolPages.fileTooLarge'))
      return
    }
    if (!next.name.toLowerCase().endsWith('.pdf') || (next.type && next.type !== 'application/pdf')) {
      setFile(null)
      setPageCount(0)
      setThumbnails([])
      setLoading(false)
      setResult(null)
      setMessageType('error')
      setMessage(translatedMessage('toolPages.invalidPdf'))
      return
    }
    setFile(next)
    setLoading(true)
    setLoadingProgress(0)
    setPageCount(0)
    setThumbnails([])
    setSelected(new Set())
    setDeleted(new Set())
    setRotations([])
    setOrder([])
    setResult(null)
    setMessage('')
    setMessageType('error')
    setConfirmDelete(false)
    setSplitMode('ranges')
    setSplitRanges('')
    setGroupSize(2)
    setCustomRange('')
    setSeparatePages(false)
  }

  const reset = () => {
    setFile(null)
    setLoading(false)
    setPageCount(0)
    setThumbnails([])
    setSelected(new Set())
    setDeleted(new Set())
    setRotations([])
    setOrder([])
    setResult(null)
    setMessage('')
    setMessageType('error')
    setProgress(0)
    setLoadingProgress(0)
    setConfirmDelete(false)
    setSplitMode('ranges')
    setSplitRanges('')
    setGroupSize(2)
    setCustomRange('')
    setSeparatePages(false)
  }

  const togglePage = (number) => {
    setMessage('')
    setResult(null)
    if (mode === 'extract') setCustomRange('')
    setSelected((current) => {
      const next = new Set(current)
      if (next.has(number)) next.delete(number)
      else next.add(number)
      return next
    })
  }

  const selectAll = () => {
    setSelected(new Set(activePages))
    setResult(null)
    if (mode === 'extract') setCustomRange('')
  }

  const clearSelection = () => {
    setSelected(new Set())
    setResult(null)
    if (mode === 'extract') setCustomRange('')
  }

  const rotateSelected = (amount) => {
    if (!selected.size) return
    setRotations((current) => current.map((value, index) => (
      selected.has(index + 1) ? (value + amount + 360) % 360 : value
    )))
    setMessage(translatedMessage('toolPages.selectedOrientation'))
    setMessageType('success')
    setResult(null)
  }

  const confirmPageDeletion = () => {
    if (!selected.size) return
    const next = new Set([...deleted, ...selected])
    setDeleted(next)
    setSelected(new Set())
    setConfirmDelete(false)
    setResult(null)
    setMessage(translatedMessage('toolPages.markedDeleted', { count: next.size }))
    setMessageType('success')
  }

  const movePage = (from, to) => {
    if (to < 0 || to >= order.length) return
    setOrder((current) => {
      const next = [...current]
      const [page] = next.splice(from, 1)
      next.splice(to, 0, page)
      return next
    })
    setResult(null)
    setMessage('')
    setMessageType('error')
  }

  const exportPdf = async () => {
    if (!file || busy || !pageCount) return
    if (mode === 'delete' && pageCount - deleted.size === 0) {
      setMessageType('error')
      setMessage(translatedMessage('errors.exportRemaining'))
      return
    }

    setBusy(true)
    setProgress(0)
    setResult(null)
    setMessage('')
    setMessageType('error')
    try {
      let outputFiles
      const base = file.name.replace(/\.pdf$/i, '').replace(/[<>:"/\\|?*]/g, '-').replace(/^\.+|[. ]+$/g, '') || 'document'
      if (mode === 'rotate') {
        const blob = await rotatePdf(file, rotations, setProgress)
        outputFiles = [{ name: `${base}-rotated.pdf`, blob }]
      } else if (mode === 'delete') {
        const keep = Array.from({ length: pageCount }, (_, index) => index + 1).filter((number) => !deleted.has(number))
        outputFiles = await createPdfGroups(file, [{ name: `${base}-pages-removed.pdf`, pages: keep }], setProgress)
      } else if (mode === 'reorder') {
        outputFiles = await createPdfGroups(file, [{ name: `${base}-reordered.pdf`, pages: order }], setProgress)
      } else {
        let groups
        if (mode === 'split') {
          if (splitMode === 'ranges') {
            groups = getRangeGroups(splitRanges, pageCount)
          } else if (splitMode === 'every') {
            groups = Array.from({ length: pageCount }, (_, index) => [index + 1])
          } else {
            const count = Number(groupSize)
            if (!Number.isInteger(count) || count < 1) throw new Error(t('errors.atLeastOnePage'))
            groups = makeGroups(Array.from({ length: pageCount }, (_, index) => index + 1), count)
          }
          outputFiles = await createPdfGroups(file, groups.map((pages, index) => ({
            name: `${base}-part-${String(index + 1).padStart(2, '0')}.pdf`,
            pages,
          })), setProgress)
        } else {
          const pages = customRange.trim() ? parsePageRanges(customRange, pageCount) : [...selected].sort((a, b) => a - b)
          if (!pages.length) throw new Error(t('errors.selectPagesExtract'))
          groups = separatePages ? pages.map((page) => [page]) : [pages]
          outputFiles = await createPdfGroups(file, groups.map((group) => ({
            name: separatePages ? `${base}-page-${group[0]}.pdf` : `${base}-extracted.pdf`,
            pages: group,
          })), setProgress)
        }
      }

      if (outputFiles.length === 1) {
        setResult({ blob: outputFiles[0].blob, filename: outputFiles[0].name, count: 1 })
      } else {
        const filename = `${base}-${mode === 'extract' ? 'extracted-pages' : 'split'}.zip`
        const zip = await createPdfZip(outputFiles, (value) => setProgress(90 + Math.round(value / 10)))
        setResult({ blob: zip, filename, count: outputFiles.length })
      }
      setMessage(translatedMessage(outputFiles.length > 1 ? 'toolPages.readyZip' : 'toolPages.readyPdf'))
      setMessageType('success')
      setProgress(100)
    } catch (error) {
      setMessage(errorMessage(error, 'errors.processing'))
      setMessageType('error')
    } finally {
      setBusy(false)
    }
  }

  const renderPageCard = (number, index) => {
    const thumbnail = thumbnails[number - 1]
    const selectable = ['rotate', 'delete', 'extract'].includes(mode)
    const markedDeleted = mode === 'delete' && deleted.has(number)
    const dragProps = mode === 'reorder' ? {
      draggable: true,
      onDragStart: (event) => {
        event.dataTransfer.setData('text/plain', String(index))
        event.dataTransfer.effectAllowed = 'move'
      },
      onDragOver: (event) => event.preventDefault(),
      onDrop: (event) => {
        event.preventDefault()
        const from = Number(event.dataTransfer.getData('text/plain'))
        if (Number.isInteger(from)) movePage(from, index)
      },
    } : {}

    return (
      <article
        className={`page-card${highlighted.has(number) ? ' selected' : ''}${markedDeleted ? ' deleted' : ''}`}
        key={number}
        {...dragProps}
      >
        {selectable && (
          <button
            type="button"
            className="page-select"
            aria-pressed={selected.has(number) || (mode === 'extract' && highlighted.has(number))}
            onClick={() => togglePage(number)}
            disabled={markedDeleted}
          >
            {(selected.has(number) || (mode === 'extract' && highlighted.has(number))) && <Check size={14} />}
          </button>
        )}
        {mode === 'reorder' && <span className="drag-handle" aria-label={t('toolPages.reorderHint')}>⋮⋮</span>}
        <div className="page-thumbnail">
          {thumbnail && <img src={thumbnail.url} alt={t('common.page', { number })} style={{ transform: `rotate(${rotations[number - 1] || 0}deg)` }} />}
        </div>
        <div className="page-card-footer">
          <span>{t('common.page', { number })}</span>
          {mode === 'reorder' && (
            <div className="row-actions">
              <button type="button" disabled={index === 0} onClick={() => movePage(index, index - 1)} aria-label={`${t('common.page', { number })} ${t('common.moveUp')}`}><ArrowUp size={15} /></button>
              <button type="button" disabled={index === order.length - 1} onClick={() => movePage(index, index + 1)} aria-label={`${t('common.page', { number })} ${t('common.moveDown')}`}><ArrowDown size={15} /></button>
            </div>
          )}
          {markedDeleted && <small>{t('toolPages.markedForDeletion')}</small>}
        </div>
      </article>
    )
  }

  const renderControls = () => {
    if (!pageCount) return null
    if (mode === 'split') {
      let groups = []
      let previewError = ''
      try {
        if (splitMode === 'ranges') groups = getRangeGroups(splitRanges, pageCount)
        if (splitMode === 'every') groups = Array.from({ length: pageCount }, (_, index) => [index + 1])
        if (splitMode === 'groups') {
          const count = Number(groupSize)
          if (Number.isInteger(count) && count > 0) groups = makeGroups(Array.from({ length: pageCount }, (_, index) => index + 1), count)
        }
      } catch (error) { previewError = localizeError(t, error, 'errors.processing') }

      return (
        <div className="editor-controls">
          <label className="control-label">{t('toolPages.splitMethod')}
            <select value={splitMode} onChange={(event) => { setSplitMode(event.target.value); setResult(null); setMessage('') }}>
              <option value="ranges">{t('toolPages.pageRanges')}</option>
              <option value="every">{t('toolPages.everyPage')}</option>
              <option value="groups">{t('toolPages.equalGroups')}</option>
            </select>
          </label>
          {splitMode === 'ranges' && (
            <label className="control-label">{t('toolPages.rangeHelp')}
              <textarea value={splitRanges} onChange={(event) => { setSplitRanges(event.target.value); setResult(null); setMessage('') }} placeholder={t('common.pageRangePlaceholder')} rows="2" />
            </label>
          )}
          {splitMode === 'groups' && (
            <label className="control-label">{t('toolPages.pagesPerDocument')}
              <input type="number" min="1" max={pageCount} value={groupSize} onChange={(event) => { setGroupSize(event.target.value); setResult(null); setMessage('') }} />
            </label>
          )}
          {previewError && splitRanges.trim() && <div className="alert error">{previewError}</div>}
          {groups.length > 0 && (
            <div className="split-preview">
              <strong>{t('toolPages.preview', { count: groups.length })}</strong>
              <div>{groups.map((group, index) => <span key={index}>{t('toolPages.part', { number: index + 1, pages: group.join(', ') })}</span>)}</div>
            </div>
          )}
        </div>
      )
    }
    if (mode === 'rotate') {
      return (
        <div className="editor-controls">
          <div className="selection-toolbar">
            <span>{t('toolPages.selectedPageCount', { count: selected.size })}</span>
            <button type="button" onClick={selectAll}>{t('common.selectAll')}</button>
            <button type="button" onClick={clearSelection}>{t('common.clearSelection')}</button>
          </div>
          <div className="rotation-toolbar" aria-label={t('toolPages.rotationControls')}>
            <button type="button" disabled={!selected.size} onClick={() => rotateSelected(-90)}><RotateCcw size={17} /> {t('toolPages.rotateLeft')}</button>
            <button type="button" disabled={!selected.size} onClick={() => rotateSelected(90)}><RotateCw size={17} /> {t('toolPages.rotateRight')}</button>
            {[90, 180, 270].map((amount) => <button key={amount} type="button" disabled={!selected.size} onClick={() => rotateSelected(amount)}>{t('toolPages.clockwise', { degrees: amount })}</button>)}
          </div>
        </div>
      )
    }
    if (mode === 'delete') {
      return (
        <div className="editor-controls">
          <div className="selection-toolbar">
            <span>{t('toolPages.selectedCountRemaining', { selected: selected.size, remaining: pageCount - deleted.size })}</span>
            <button type="button" onClick={selectAll}>{t('common.selectAll')}</button>
            <button type="button" onClick={clearSelection}>{t('common.clearSelection')}</button>
            <button className="danger-button" type="button" disabled={!selected.size} onClick={() => setConfirmDelete(true)}><Trash2 size={16} /> {t('toolPages.deleteSelected')}</button>
          </div>
          {confirmDelete && (
            <div className="confirm-panel" role="alertdialog" aria-label={t('toolPages.confirmDeleteTitle')}>
              <span>{t('toolPages.confirmDeleteMessage', { count: selected.size })}</span>
              <button type="button" className="danger-button" onClick={confirmPageDeletion}>{t('common.confirmDelete')}</button>
              <button type="button" className="text-button" onClick={() => setConfirmDelete(false)}>{t('common.cancel')}</button>
            </div>
          )}
        </div>
      )
    }
    if (mode === 'extract') {
      return (
        <div className="editor-controls">
          <div className="selection-toolbar">
            <span>{t('toolPages.selectedPageCount', { count: customRange.trim() && !rangeError ? rangePages.length : selected.size })}</span>
            <button type="button" onClick={selectAll}>{t('common.selectAll')}</button>
            <button type="button" onClick={clearSelection}>{t('common.clearSelection')}</button>
          </div>
          <label className="control-label">{t('toolPages.customPageRanges')}
            <input value={customRange} onChange={(event) => { setCustomRange(event.target.value); setResult(null); setMessage('') }} placeholder={t('common.pageRangePlaceholder')} aria-invalid={Boolean(rangeError)} />
          </label>
          {rangeError && <div className="alert error">{rangeError}</div>}
          <label className="setting-option extract-option">
            <input type="checkbox" checked={separatePages} onChange={(event) => { setSeparatePages(event.target.checked); setResult(null) }} />
            <div><strong>{t('toolPages.extractSeparately')}</strong><small>{t('toolPages.zipIndividual')}</small></div>
          </label>
        </div>
      )
    }
    return (
      <div className="editor-controls">
        <p className="reorder-hint"><ArrowLeft size={16} /> {t('toolPages.reorderHint')} <ArrowRight size={16} /></p>
        <div className="sequence-preview"><strong>{t('toolPages.newSequence')}</strong> {order.join(' → ')}</div>
      </div>
    )
  }

  const canExport = Boolean(file && !loading && !busy && pageCount)
    && (mode !== 'delete' || pageCount - deleted.size > 0)

  return (
    <ToolShell title={title} description={description} accent={accent}>
      <FileUploader
        accept=".pdf,application/pdf"
        files={[]}
        onFiles={handleFiles}
        onRemove={reset}
        title={file ? 'common.dropAnotherPdf' : 'common.dropPdf'}
        subtitle="toolPages.dropPdfBrowse"
      />
      {message && !result && <div className={`alert ${messageType}`} role={messageType === 'error' ? 'alert' : 'status'}>{resolveMessage(t, message)}</div>}
      {file && (
        <div className="selected-meta pdf-file-meta">
          <strong title={file.name}>{file.name}</strong>
          <span>{pageCount ? t('toolPages.filePageCount', { size: formatFileSize(file.size), count: pageCount }) : formatFileSize(file.size)}</span>
        </div>
      )}
      {loading && <ProgressBar progress={loadingProgress} label="toolPages.loadingPdfPages" />}
      {pageCount > 0 && (
        <>
          {renderControls()}
          <div className="page-grid" aria-label={t('toolPages.pagePreviewLabel')}>
            {activePages.map((number, index) => renderPageCard(number, index))}
          </div>
        </>
      )}
      {busy && <ProgressBar progress={progress} label={mode === 'rotate' ? 'toolPages.applyingRotations' : 'toolPages.creatingFiles'} />}
      {result && (
        <div className="alert success" role="status">
          {message} {result.count > 1 && t('toolPages.documentsIncluded', { count: result.count })}
        </div>
      )}
      <div className="action-row">
        <button className="primary-button" type="button" disabled={!canExport} onClick={exportPdf}>
          {busy ? t('toolPages.processing') : mode === 'split' ? t('toolPages.splitPdf') : mode === 'rotate' ? t('toolPages.applyRotation') : mode === 'delete' ? t('toolPages.exportPdf') : mode === 'extract' ? t('toolPages.extractPages') : t('toolPages.exportReorderedPdf')}
        </button>
        {result && <DownloadButton blob={result.blob} filename={result.filename} />}
        <button className="text-button" type="button" onClick={reset} disabled={busy}>{t('toolPages.reset')}</button>
      </div>
      {mode === 'delete' && pageCount - deleted.size === 0 && <div className="limitation">{t('toolPages.deleteKeepPage')}</div>}
    </ToolShell>
  )
}
