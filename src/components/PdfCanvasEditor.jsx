import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { resolveMessage, translatedMessage } from '../i18n/errors'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { ChevronLeft, ChevronRight } from 'lucide-react'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

const EMPTY_ITEMS = []

export default function PdfCanvasEditor({ file, tool, text = '', color = '#2563eb', fontSize = 16, signature = '', signatureDate = '', onItemsChange }) {
  const { t } = useTranslation()
  const [document, setDocument] = useState(null)
  const [pageNumber, setPageNumber] = useState(1)
  const [dimensions, setDimensions] = useState(null)
  const [stageWidth, setStageWidth] = useState(0)
  const [items, setItems] = useState(EMPTY_ITEMS)
  const [draft, setDraft] = useState(null)
  const [selectedId, setSelectedId] = useState('')
  const [error, setError] = useState('')
  const [rendering, setRendering] = useState(false)
  const [historySize, setHistorySize] = useState({ undo: 0, redo: 0 })
  const canvasRef = useRef(null)
  const stageRef = useRef(null)
  const svgRef = useRef(null)
  const interaction = useRef(null)
  const draftRef = useRef(null)
  const undoStack = useRef([])
  const redoStack = useRef([])

  useEffect(() => {
    onItemsChange?.(items)
  }, [items, onItemsChange])

  useEffect(() => {
    let task
    let cancelled = false

    if (!file) return undefined
    file.arrayBuffer().then((buffer) => {
      if (cancelled) return
      task = pdfjsLib.getDocument({ data: new Uint8Array(buffer) })
      task.promise.then((pdf) => {
        if (!cancelled) setDocument(pdf)
        else task.destroy()
      }).catch((cause) => {
        if (!cancelled) setError(translatedMessage(
          /password|encrypted/i.test(cause.message || '') ? 'errors.passwordProtectedUnlock' : 'errors.pdfInvalid',
        ))
      })
    }).catch(() => {
      if (!cancelled) setError(translatedMessage('errors.pdfInvalid'))
    })

    return () => {
      cancelled = true
      if (task) task.destroy()
    }
  }, [file])

  useEffect(() => {
    if (!document || !stageRef.current) return undefined
    const observer = new ResizeObserver(() => {
      const nextWidth = Math.max(240, stageRef.current.clientWidth - 24)
      setStageWidth((current) => current === nextWidth ? current : nextWidth)
    })
    observer.observe(stageRef.current)
    return () => observer.disconnect()
  }, [document])

  useEffect(() => {
    if (!document || !canvasRef.current || !stageRef.current) return undefined
    let renderTask
    let cancelled = false
    setRendering(true)

    const render = async () => {
      try {
        const page = await document.getPage(pageNumber)
        const baseViewport = page.getViewport({ scale: 1 })
        const availableWidth = stageWidth || Math.max(240, stageRef.current.clientWidth - 24)
        const scale = Math.min(1, availableWidth / baseViewport.width, 760 / baseViewport.height)
        const viewport = page.getViewport({ scale })
        const ratio = window.devicePixelRatio || 1
        const canvas = canvasRef.current
        canvas.width = Math.ceil(viewport.width * ratio)
        canvas.height = Math.ceil(viewport.height * ratio)
        canvas.style.width = `${viewport.width}px`
        canvas.style.height = `${viewport.height}px`
        setDimensions({
          width: baseViewport.width,
          height: baseViewport.height,
          displayWidth: viewport.width,
          displayHeight: viewport.height,
          baseViewport,
        })
        renderTask = page.render({
          canvas,
          canvasContext: canvas.getContext('2d'),
          viewport,
          transform: ratio === 1 ? null : [ratio, 0, 0, ratio, 0, 0],
        })
        await renderTask.promise
        page.cleanup()
      } catch (cause) {
        if (!cancelled && cause.name !== 'RenderingCancelledException') {
          setError(translatedMessage('errors.pdfInvalid'))
        }
      } finally {
        if (!cancelled) setRendering(false)
      }
    }
    render()
    return () => {
      cancelled = true
      renderTask?.cancel()
    }
  }, [document, pageNumber, stageWidth])

  const pointFor = (event) => {
    const bounds = svgRef.current.getBoundingClientRect()
    return {
      x: (event.clientX - bounds.left) * dimensions.width / bounds.width,
      y: (event.clientY - bounds.top) * dimensions.height / bounds.height,
    }
  }

  const commit = (next, previous = items) => {
    undoStack.current = [...undoStack.current, previous]
    redoStack.current = []
    setHistorySize({ undo: undoStack.current.length, redo: 0 })
    setItems(next)
  }

  const undo = () => {
    if (!undoStack.current.length) return
    redoStack.current = [...redoStack.current, items]
    setItems(undoStack.current[undoStack.current.length - 1])
    undoStack.current = undoStack.current.slice(0, -1)
    setHistorySize({ undo: undoStack.current.length, redo: redoStack.current.length })
    setSelectedId('')
  }

  const redo = () => {
    if (!redoStack.current.length) return
    undoStack.current = [...undoStack.current, items]
    setItems(redoStack.current[redoStack.current.length - 1])
    redoStack.current = redoStack.current.slice(0, -1)
    setHistorySize({ undo: undoStack.current.length, redo: redoStack.current.length })
  }

  const onPointerDown = (event) => {
    if (!dimensions || !tool || !['highlight', 'underline', 'strike', 'text', 'comment', 'pencil', 'rectangle', 'circle', 'arrow', 'signature', 'select'].includes(tool)) return
    const point = pointFor(event)
    const target = event.target
    const itemId = target.getAttribute('data-item-id')
    const item = itemId ? items.find((entry) => entry.id === itemId) : null
    const handle = target.getAttribute('data-resize-handle')

    if (item?.type === 'signature') {
      event.preventDefault()
      setSelectedId(item.id)
      interaction.current = {
        mode: handle ? 'resize' : 'move',
        pointer: point,
        item,
        base: items,
      }
      svgRef.current.setPointerCapture(event.pointerId)
      return
    }

    if (tool === 'select') return
    event.preventDefault()
    setSelectedId('')
    svgRef.current.setPointerCapture(event.pointerId)

    if (tool === 'text' || tool === 'comment') {
      if (!text.trim()) {
        setError(translatedMessage(tool === 'comment' ? 'advanced.enterCommentBeforePlacing' : 'advanced.enterTextBeforePlacing'))
        return
      }
      setError('')
      const newItem = { id: crypto.randomUUID(), type: tool, page: pageNumber, x: point.x, y: point.y, width: 0, height: 0, text: text.trim(), color, size: Number(fontSize) }
      commit([...items, newItem])
      return
    }

    if (tool === 'signature') {
      if (!signature) {
        setError(translatedMessage('advanced.createSignatureBeforePlacing'))
        return
      }
      setError('')
      const newItem = { id: crypto.randomUUID(), type: 'signature', page: pageNumber, x: point.x, y: point.y, width: 180, height: 70, data: signature, color }
      const newItems = [...items, newItem]
      if (signatureDate) newItems.push({ id: crypto.randomUUID(), type: 'text', page: pageNumber, x: point.x, y: point.y + 78, width: 0, height: 0, text: signatureDate, color: '#334155', size: 12 })
      commit(newItems)
      setSelectedId(newItem.id)
      return
    }

    setError('')
    const type = tool === 'pencil' ? 'path' : tool
    const newItem = {
      id: crypto.randomUUID(),
      type,
      page: pageNumber,
      x: point.x,
      y: point.y,
      width: 0,
      height: 0,
      points: type === 'path' ? [[point.x, point.y]] : undefined,
      color,
      size: Number(fontSize),
      thickness: Math.max(1.5, Number(fontSize) / 8),
    }
    interaction.current = { mode: 'draw', start: point, item: newItem }
    draftRef.current = newItem
    setDraft(newItem)
  }

  const onPointerMove = (event) => {
    if (!interaction.current || !dimensions) return
    const currentPoint = pointFor(event)
    const active = interaction.current
    if (active.mode === 'draw') {
      const { item, start } = active
      if (item.type === 'path') {
        const nextDraft = { ...item, points: [...item.points, [currentPoint.x, currentPoint.y]] }
        draftRef.current = nextDraft
        setDraft(nextDraft)
      } else {
        const left = Math.min(start.x, currentPoint.x)
        const top = Math.min(start.y, currentPoint.y)
        const nextDraft = {
          ...item,
          x: item.type === 'arrow' ? start.x : left,
          y: item.type === 'arrow' ? start.y : top,
          width: item.type === 'arrow' ? currentPoint.x - start.x : Math.abs(currentPoint.x - start.x),
          height: item.type === 'arrow' ? currentPoint.y - start.y : Math.abs(currentPoint.y - start.y),
        }
        draftRef.current = nextDraft
        setDraft(nextDraft)
      }
    } else {
      const dx = currentPoint.x - active.pointer.x
      const dy = currentPoint.y - active.pointer.y
      const next = items.map((item) => item.id !== active.item.id ? item : active.mode === 'move'
        ? { ...item, x: active.item.x + dx, y: active.item.y + dy }
        : { ...item, width: Math.max(24, active.item.width + dx), height: Math.max(20, active.item.height + dy) })
      setItems(next)
    }
  }

  const onPointerUp = (event) => {
    if (!interaction.current) return
    const active = interaction.current
    if (active.mode === 'draw') {
      let completed = draftRef.current || active.item
      if (completed.type !== 'path' && event && dimensions) {
        const end = pointFor(event)
        const left = Math.min(active.start.x, end.x)
        const top = Math.min(active.start.y, end.y)
        completed = {
          ...completed,
          x: completed.type === 'arrow' ? active.start.x : left,
          y: completed.type === 'arrow' ? active.start.y : top,
          width: completed.type === 'arrow' ? end.x - active.start.x : Math.abs(end.x - active.start.x),
          height: completed.type === 'arrow' ? end.y - active.start.y : Math.abs(end.y - active.start.y),
        }
      }
      if (completed.type === 'path' || Math.abs(completed.width) > 3 || Math.abs(completed.height) > 3) {
        commit([...items, completed])
      }
      draftRef.current = null
      setDraft(null)
    } else if (active.mode === 'move' || active.mode === 'resize') {
      undoStack.current = [...undoStack.current, active.base]
      redoStack.current = []
      setHistorySize({ undo: undoStack.current.length, redo: 0 })
    }
    interaction.current = null
  }

  const visibleItems = [...items.filter((item) => item.page === pageNumber), ...(draft ? [draft] : [])]
  const selected = items.find((item) => item.id === selectedId && item.page === pageNumber)

  return (
    <section className="pdf-editor" aria-label={t('editor.pageEditor')}>
      <div className="pdf-editor-toolbar">
        <button type="button" className="editor-icon-button" onClick={undo} disabled={!historySize.undo} aria-label={t('editor.undo')}>
          {t('editor.undo')}
        </button>
        <button type="button" className="editor-icon-button" onClick={redo} disabled={!historySize.redo} aria-label={t('editor.redo')}>
          {t('editor.redo')}
        </button>
        {selected && <button type="button" className="editor-icon-button" onClick={() => { commit(items.filter((item) => item.id !== selected.id)); setSelectedId('') }}>{t('editor.removeSignature')}</button>}
        <span className="editor-hint">{t(tool === 'select' ? 'editor.selectHint' : tool === 'highlight' || tool === 'underline' || tool === 'strike' ? 'editor.markHint' : tool === 'pencil' || tool === 'rectangle' || tool === 'circle' || tool === 'arrow' ? 'editor.drawHint' : 'editor.placeHint')}</span>
      </div>
      {error && <div className="alert error">{resolveMessage(t, error)}</div>}
      {!document && !error && <div className="pdf-editor-loading">{rendering ? t('editor.rendering') : t('editor.loadingPreview')}</div>}
      {document && (
        <>
          <div className="pdf-editor-stage" ref={stageRef}>
            <canvas ref={canvasRef} className="pdf-page-canvas" />
            {dimensions && (
              <svg
                ref={svgRef}
                className={`pdf-annotation-layer tool-${tool || 'select'}`}
                style={{ width: dimensions.displayWidth, height: dimensions.displayHeight }}
                viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
              >
                {visibleItems.map((item) => {
                  if (item.type === 'path') {
                    return <polyline key={item.id} points={item.points.map((point) => point.join(',')).join(' ')} fill="none" stroke={item.color} strokeWidth={item.thickness} strokeLinecap="round" strokeLinejoin="round" />
                  }
                  if (item.type === 'text') {
                    return <text key={item.id} x={item.x} y={item.y} fill={item.color} fontSize={item.size} fontFamily="Arial, sans-serif">{item.text}</text>
                  }
                  if (item.type === 'comment') {
                    return <g key={item.id}><circle cx={item.x + 8} cy={item.y - 5} r="9" fill={item.color} /><text x={item.x + 5.2} y={item.y - 1.5} fill="white" fontSize="12">i</text><text x={item.x + 23} y={item.y - 1} fill={item.color} fontSize={item.size}>{item.text}</text></g>
                  }
                  if (item.type === 'signature') {
                    return <g key={item.id} data-item-id={item.id} className="signature-item">
                      <image data-item-id={item.id} href={item.data} x={item.x} y={item.y} width={item.width} height={item.height} preserveAspectRatio="none" />
                      {selectedId === item.id && <><rect x={item.x} y={item.y} width={item.width} height={item.height} fill="none" stroke="#2563eb" strokeDasharray="5 4" /><rect data-resize-handle="se" data-item-id={item.id} x={item.x + item.width - 7} y={item.y + item.height - 7} width="14" height="14" fill="white" stroke="#2563eb" /></>}
                    </g>
                  }
                  if (item.type === 'arrow') {
                    return <line key={item.id} x1={item.x} y1={item.y} x2={item.x + item.width} y2={item.y + item.height} stroke={item.color} strokeWidth={item.thickness} markerEnd={`url(#arrowhead-${item.id})`} />
                  }
                  if (item.type === 'underline' || item.type === 'strike') {
                    const y = item.y + (item.type === 'strike' ? item.height / 2 : item.height)
                    return <line key={item.id} x1={item.x} y1={y} x2={item.x + item.width} y2={y} stroke={item.color} strokeWidth={item.thickness} />
                  }
                  if (item.type === 'circle') {
                    return <ellipse key={item.id} cx={item.x + item.width / 2} cy={item.y + item.height / 2} rx={item.width / 2} ry={item.height / 2} fill="none" stroke={item.color} strokeWidth={item.thickness} />
                  }
                  return <rect key={item.id} x={item.x} y={item.y} width={item.width} height={item.height} fill={item.type === 'highlight' ? item.color : 'none'} fillOpacity={item.type === 'highlight' ? 0.35 : 0} stroke={item.type === 'highlight' ? 'none' : item.color} strokeWidth={item.thickness} />
                })}
                <defs>{visibleItems.filter((item) => item.type === 'arrow').map((item) => <marker key={item.id} id={`arrowhead-${item.id}`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0,0 L0,6 L7,3 z" fill={item.color} /></marker>)}</defs>
              </svg>
            )}
          </div>
          <div className="pdf-editor-pagination">
            <button type="button" onClick={() => { setPageNumber((value) => Math.max(1, value - 1)); setSelectedId('') }} disabled={pageNumber <= 1}><ChevronLeft size={17} /> {t('editor.previous')}</button>
            <span>{t('editor.page', { page: pageNumber, total: document.numPages })}</span>
            <button type="button" onClick={() => { setPageNumber((value) => Math.min(document.numPages, value + 1)); setSelectedId('') }} disabled={pageNumber >= document.numPages}>{t('editor.next')} <ChevronRight size={17} /></button>
          </div>
        </>
      )}
    </section>
  )
}
