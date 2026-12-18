import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ArrowLeft, Check, Eraser, Eye, EyeOff, PenLine, Type, Upload, Trash2, Save, Copy, Minus, Plus, Grid, Maximize, Minimize, Undo, Redo, Image, Palette, Move, RotateCcw, RotateCw, Layers, AlignCenter, AlignLeft, AlignRight, AlignHorizontalDistributeCenter, AlignVerticalDistributeCenter, ChevronDown, ChevronUp } from 'lucide-react'
import FileUploader from '../components/FileUploader'
import PDFPreview from '../components/PDFPreview'
import PdfCanvasEditor from '../components/PdfCanvasEditor'
import ProgressBar from '../components/ProgressBar'
import DownloadButton from '../components/DownloadButton'
import ToolShell from './ToolShell'
import { useFileUpload } from '../hooks/useFileUpload'
import { formatFileSize } from '../utils/formatFileSize'
import {
  exportAnnotatedPdf,
  fillPdfForm,
  inspectPdfForm,
  protectPdf,
  unlockPdf,
} from '../services/advancedPdfService'
import { errorMessage, resolveMessage, translatedMessage } from '../i18n/errors'

const toolDetails = {
  annotate: {
    title: 'tools.annotatePdf.0',
    description: 'advanced.annotateDescription',
    accent: '#7c3aed',
    path: '/annotate-pdf',
  },
  fill: {
    title: 'tools.fillPdf.0',
    description: 'advanced.fillDescription',
    accent: '#0891b2',
    path: '/fill-pdf-form',
  },
  sign: {
    title: 'tools.signPdf.0',
    description: 'advanced.signDescription',
    accent: '#2563eb',
    path: '/sign-pdf',
  },
  protect: {
    title: 'tools.protectPdf.0',
    description: 'advanced.protectDescription',
    accent: '#16a34a',
    path: '/protect-pdf',
  },
  unlock: {
    title: 'tools.unlockPdf.0',
    description: 'advanced.unlockDescription',
    accent: '#ef6c45',
    path: '/unlock-pdf',
  },
}

const annotateTools = [
  ['highlight', 'advanced.toolHighlight'],
  ['underline', 'advanced.toolUnderline'],
  ['strike', 'advanced.toolStrikethrough'],
  ['text', 'advanced.toolTextBox'],
  ['comment', 'advanced.toolComment'],
  ['pencil', 'advanced.toolPencil'],
  ['rectangle', 'advanced.toolRectangle'],
  ['circle', 'advanced.toolCircle'],
  ['arrow', 'advanced.toolArrow'],
]

const passwordRules = [
  ['length', 'advanced.passwordLength'],
  ['upper', 'advanced.passwordUpper'],
  ['lower', 'advanced.passwordLower'],
  ['number', 'advanced.passwordNumber'],
]

function isPdf(file) {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
}

function makeSignatureData(text, fontFamily, color = '#111827') {
  const canvas = window.document.createElement('canvas')
  canvas.width = 900
  canvas.height = 220
  const context = canvas.getContext('2d')
  context.clearRect(0, 0, canvas.width, canvas.height)
  context.fillStyle = color
  context.font = `italic 100px "${fontFamily}"`
  context.textBaseline = 'middle'
  context.fillText(text, 18, 115)
  return canvas.toDataURL('image/png')
}

function makeInitialsData(text, fontFamily, color = '#111827') {
  const canvas = window.document.createElement('canvas')
  canvas.width = 300
  canvas.height = 220
  const context = canvas.getContext('2d')
  context.clearRect(0, 0, canvas.width, canvas.height)
  context.fillStyle = color
  context.font = `bold 140px "${fontFamily}"`
  context.textBaseline = 'middle'
  context.fillText(text, 10, 125)
  return canvas.toDataURL('image/png')
}

function SignatureCreator({ value, onChange, isInitials = false }) {
  const { t } = useTranslation()
  const canvasRef = useRef(null)
  const [method, setMethod] = useState('draw')
  const [typed, setTyped] = useState('')
  const [font, setFont] = useState('Segoe Script')
  const [color, setColor] = useState('#111827')
  const [strokeWidth, setStrokeWidth] = useState(5)
  const [uploadName, setUploadName] = useState('')
  const [uploadError, setUploadError] = useState('')
  const [savedSignatures, setSavedSignatures] = useState(() => {
    try {
      const stored = localStorage.getItem('pdfkigali-saved-signatures')
      return stored ? JSON.parse(stored) : []
    } catch { return [] }
  })
  const drawing = useRef(false)
  const hasStroke = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (canvas) {
      const context = canvas.getContext('2d')
      context.clearRect(0, 0, canvas.width, canvas.height)
    }
    if (method === 'type' && typed.trim()) {
      if (isInitials) onChange(makeInitialsData(typed.trim().toUpperCase(), font, color))
      else onChange(makeSignatureData(typed.trim(), font, color))
    } else if (method !== 'draw') onChange('')
    else onChange('')
  }, [font, method, onChange, typed, color, isInitials])

  const pointFor = (event) => {
    const bounds = canvasRef.current.getBoundingClientRect()
    return {
      x: (event.clientX - bounds.left) * canvasRef.current.width / bounds.width,
      y: (event.clientY - bounds.top) * canvasRef.current.height / bounds.height,
    }
  }
  const startDrawing = (event) => {
    drawing.current = true
    canvasRef.current.setPointerCapture(event.pointerId)
    const point = pointFor(event)
    const context = canvasRef.current.getContext('2d')
    context.beginPath()
    context.moveTo(point.x, point.y)
  }
  const draw = (event) => {
    if (!drawing.current) return
    hasStroke.current = true
    const point = pointFor(event)
    const context = canvasRef.current.getContext('2d')
    context.strokeStyle = color
    context.lineWidth = strokeWidth
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.lineTo(point.x, point.y)
    context.stroke()
  }
  const finishDrawing = () => {
    if (!drawing.current) return
    drawing.current = false
    if (hasStroke.current) onChange(canvasRef.current.toDataURL('image/png'))
  }
  const clearDrawing = () => {
    const canvas = canvasRef.current
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
    hasStroke.current = false
    onChange('')
  }
  const readImage = (file) => {
    if (!file) return
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 10 * 1024 * 1024) {
      onChange('')
      setUploadName('')
      setUploadError(t('advanced.signatureUploadError'))
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      onChange(String(reader.result))
      setUploadName(file.name)
      setUploadError('')
    }
    reader.onerror = () => {
      onChange('')
      setUploadError(t('advanced.signatureReadError'))
    }
    reader.readAsDataURL(file)
  }
  const saveSignature = () => {
    if (!value) return
    const newSig = { data: value, type: method, font, color, strokeWidth, createdAt: Date.now() }
    const updated = [...savedSignatures, newSig].slice(-10)
    setSavedSignatures(updated)
    localStorage.setItem('pdfkigali-saved-signatures', JSON.stringify(updated))
  }
  const loadSignature = (sig) => {
    onChange(sig.data)
    setMethod(sig.type)
    if (sig.font) setFont(sig.font)
    if (sig.color) setColor(sig.color)
    if (sig.strokeWidth) setStrokeWidth(sig.strokeWidth)
  }
  const deleteSignature = (idx) => {
    const updated = savedSignatures.filter((_, i) => i !== idx)
    setSavedSignatures(updated)
    localStorage.setItem('pdfkigali-saved-signatures', JSON.stringify(updated))
  }

  return (
    <div className='signature-creator'>
      <div className='signature-methods' role='group' aria-label={t('advanced.signatureMethod')}>
        <button type='button' className={method === 'draw' ? 'active' : ''} onClick={() => setMethod('draw')}>
          <PenLine size={16} /> {t('advanced.draw')}
        </button>
        <button type='button' className={method === 'type' ? 'active' : ''} onClick={() => setMethod('type')}>
          <Type size={16} /> {t('advanced.type')}
        </button>
        <button type='button' className={method === 'upload' ? 'active' : ''} onClick={() => setMethod('upload')}>
          <Upload size={16} /> {t('advanced.upload')}
        </button>
      </div>

      {method === 'draw' && (
        <div>
          <div className='draw-toolbar'>
            <label className='control-label inline'>
              <Palette size={16} />
              <input type='color' value={color} onChange={(e) => setColor(e.target.value)} />
            </label>
            <label className='control-label inline'>
              <Minus size={14} />
              <input type='range' min='1' max='20' value={strokeWidth} onChange={(e) => setStrokeWidth(Number(e.target.value))} />
              <Plus size={14} />
              <span>{strokeWidth}px</span>
            </label>
          </div>
          <canvas
            ref={canvasRef}
            className='signature-pad'
            width='900'
            height='220'
            aria-label={t('advanced.drawSignature')}
            onPointerDown={startDrawing}
            onPointerMove={draw}
            onPointerUp={finishDrawing}
            onPointerCancel={finishDrawing}
          />
          <div className='signature-actions-row'>
            <button type='button' className='text-button signature-clear' onClick={clearDrawing}>
              <Eraser size={15} /> {t('advanced.clearSignature')}
            </button>
            {value && (
              <button type='button' className='secondary-button' onClick={saveSignature}>
                <Save size={15} /> {t('advanced.saveSignature')}
              </button>
            )}
          </div>
        </div>
      )}

      {method === 'type' && (
        <div className='signature-type-controls'>
          <label className='control-label'>
            {t('advanced.typeSignature')}
            <input value={typed} onChange={(event) => setTyped(event.target.value)} maxLength={isInitials ? 3 : 70} placeholder={isInitials ? t('advanced.initialsPlaceholder') : t('advanced.yourName')} />
          </label>
          <label className='control-label'>
            {t('advanced.signatureStyle')}
            <select value={font} onChange={(event) => setFont(event.target.value)}>
              <option>Segoe Script</option>
              <option>Brush Script MT</option>
              <option>Georgia</option>
              <option>Palatino Linotype</option>
              <option>Dancing Script</option>
              <option>Great Vibes</option>
              <option>Pacifico</option>
              <option>Satisfy</option>
              <option>Alex Brush</option>
              <option>Allura</option>
              <option>Amsterdam</option>
              <option>Playfair Display</option>
            </select>
          </label>
          <label className='control-label inline'>
            <Palette size={16} />
            <input type='color' value={color} onChange={(e) => setColor(e.target.value)} />
          </label>
          {typed && <div className='typed-signature-preview' style={{ fontFamily: font, color }}>{isInitials ? typed.toUpperCase() : typed}</div>}
        </div>
      )}

      {method === 'upload' && (
        <>
          <label className='signature-upload'>
            <Upload size={19} />
            <span>{uploadName || t('advanced.chooseSignatureImage')}</span>
            <input type='file' accept='image/png,image/jpeg' onChange={(event) => readImage(event.target.files[0])} />
          </label>
          {uploadError && <div className='alert error'>{uploadError}</div>}
        </>
      )}

      {savedSignatures.length > 0 && (
        <div className='saved-signatures-section'>
          <h4>{t('advanced.savedSignatures')}</h4>
          <div className='saved-signatures-grid'>
            {savedSignatures.map((sig, idx) => (
              <div key={idx} className='saved-sig-item'>
                <img src={sig.data} alt='Saved signature' className='saved-sig-img' onClick={() => loadSignature(sig)} />
                <button type='button' className='delete-saved-sig' onClick={() => deleteSignature(idx)} aria-label={t('advanced.deleteSignature')}>
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {value && method !== 'type' && <div className='signature-ready'><Check size={15} /> {t('advanced.signatureReady')}</div>}
    </div>
  )
}function FormField({ field, value, onChange }) {
  const { t } = useTranslation()
  const id = `form-${field.name}`
  if (field.type === 'PDFCheckBox') {
    return <label className="pdf-form-checkbox"><input type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(field.name, event.target.checked)} /><span>{field.name}</span></label>
  }
  if (field.type === 'PDFRadioGroup') {
    return (
      <fieldset className="pdf-radio-group">
        <legend>{field.name}</legend>
        {field.options.map((option) => <label key={option}><input type="radio" name={id} value={option} checked={value === option} onChange={() => onChange(field.name, option)} />{option}</label>)}
      </fieldset>
    )
  }
  if (field.type === 'PDFDropdown' || field.type === 'PDFOptionList') {
    return (
      <label className="control-label" htmlFor={id}>
        {field.name}
        <select id={id} value={value || ''} onChange={(event) => onChange(field.name, event.target.value)}>
          <option value="">{t('advanced.selectOption')}</option>
          {field.options.map((option) => <option value={option} key={option}>{option}</option>)}
        </select>
      </label>
    )
  }
  if (field.type === 'PDFTextField' || field.type === 'PDFSignature') {
    const dateField = /date/i.test(field.name)
    return (
      <label className="control-label" htmlFor={id}>
        {field.name}
        <input id={id} type={dateField ? 'date' : 'text'} value={value || ''} onChange={(event) => onChange(field.name, event.target.value)} />
      </label>
    )
  }
  return <div className="unsupported-field">{t('advanced.unsupportedField', { name: field.name })}</div>
}

function PasswordInput({ id, label, autoComplete, value, onChange, visible, onToggle }) {
  const { t } = useTranslation()
  const toggleLabel = `${t(visible ? 'advanced.hide' : 'advanced.show')} ${label.toLowerCase()}`
  return (
    <div className="control-label">
      <label htmlFor={id}>{label}</label>
      <div className="password-input-wrap">
        <input id={id} type={visible ? 'text' : 'password'} autoComplete={autoComplete} value={value} onChange={(event) => onChange(event.target.value)} />
        <button type="button" className="password-visibility-toggle" aria-label={toggleLabel} aria-pressed={visible} onClick={onToggle}>
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
    </div>
  )
}

export default function PdfToolPage({ mode }) {
  const { t } = useTranslation()
  const details = toolDetails[mode]
  const upload = useFileUpload()
  const file = upload.files[0]
  const [tool, setTool] = useState(mode === 'annotate' ? 'highlight' : mode === 'fill' ? 'text' : mode === 'sign' ? 'signature' : '')
  const [annotations, setAnnotations] = useState([])
  const [text, setText] = useState('')
  const [color, setColor] = useState('#2563eb')
  const [fontSize, setFontSize] = useState(16)
  const [signature, setSignature] = useState('')
  const [initials, setInitials] = useState('')
  const [signatureDateEnabled, setSignatureDateEnabled] = useState(false)
  const [signatureDate, setSignatureDate] = useState(() => {
    const now = new Date()
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset())
    return now.toISOString().slice(0, 10)
  })
  const [signatureDateFormat, setSignatureDateFormat] = useState('MM/DD/YYYY')
  const [signatureColor, setSignatureColor] = useState('#111827')
  const [signatureSize, setSignatureSize] = useState(100)
  const [fields, setFields] = useState([])
  const [values, setValues] = useState({})
  const [fieldLoading, setFieldLoading] = useState(false)
  const [fieldError, setFieldError] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [confirmationVisible, setConfirmationVisible] = useState(false)
  const [permissions, setPermissions] = useState({ printing: true, copying: true, modifying: true })
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [progress, setProgress] = useState(0)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [editorKey, setEditorKey] = useState(0)

  useEffect(() => {
    let active = true
    if (!file || mode !== 'fill') return undefined
    inspectPdfForm(file).then((detected) => {
      if (!active) return
      setFields(detected)
      setValues(Object.fromEntries(detected.map((field) => [field.name, field.value])))
    }).catch((cause) => {
      if (active) setFieldError(errorMessage(cause, 'advanced.formInspectError'))
    }).finally(() => {
      if (active) setFieldLoading(false)
    })
    return () => { active = false }
  }, [file, mode])

  const passwordValid = password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /\d/.test(password)
  const handleUpload = (incoming) => {
    const hasValidPdf = [...incoming].some((item) => isPdf(item) && item.size <= 100 * 1024 * 1024)
    upload.addFiles(incoming, (item) => isPdf(item) && item.size <= 100 * 1024 * 1024, false)
    setAnnotations([])
    setResult(null)
    setMessage('')
    setError('')
    setEditorKey((current) => current + 1)
    if (mode === 'fill') {
      setFields([])
      setValues({})
      setFieldError('')
      setFieldLoading(hasValidPdf)
    }
  }
  const updateValue = (name, value) => setValues((current) => ({ ...current, [name]: value }))

  const process = async () => {
    if (!file || busy) return
    setBusy(true)
    setProgress(0)
    setError('')
    setMessage('')
    setResult(null)
    const progressCallback = (value) => setProgress(value)
    try {
      let output
      if (mode === 'annotate') output = await exportAnnotatedPdf(file, annotations, progressCallback)
      else if (mode === 'fill') output = await fillPdfForm(file, values, annotations, progressCallback)
      else if (mode === 'sign') output = await exportAnnotatedPdf(file, annotations, progressCallback)
      else if (mode === 'protect') output = await protectPdf(file, password, permissions, progressCallback)
      else output = await unlockPdf(file, password, progressCallback)
      setResult(output)
      setMessage(translatedMessage(mode === 'protect'
        ? 'advanced.protectComplete'
        : mode === 'unlock' ? 'advanced.unlockComplete'
          : mode === 'sign' ? 'advanced.signComplete'
            : mode === 'fill' ? 'advanced.fillComplete'
              : 'advanced.annotateComplete'))
    } catch (cause) {
      setError(errorMessage(cause, 'advanced.couldNotProcess'))
    } finally {
      setBusy(false)
    }
  }

  const reset = () => {
    upload.reset()
    setResult(null)
    setAnnotations([])
    setFields([])
    setValues({})
    setFieldError('')
    setPassword('')
    setConfirmation('')
    setPasswordVisible(false)
    setConfirmationVisible(false)
    setMessage('')
    setError('')
    setProgress(0)
    setFieldLoading(false)
  }
  const removeFile = () => {
    upload.reset()
    setResult(null)
    setAnnotations([])
    setFields([])
    setValues({})
    setFieldError('')
    setFieldLoading(false)
    setMessage('')
    setError('')
    setPassword('')
    setConfirmation('')
    setPasswordVisible(false)
    setConfirmationVisible(false)
    setProgress(0)
  }

  const downloadName = file ? `${file.name.replace(/\.pdf$/i, '')}-${mode === 'annotate' ? 'annotated' : mode === 'fill' ? 'filled' : mode === 'sign' ? 'signed' : mode === 'protect' ? 'protected' : 'unlocked'}.pdf` : ''
  const selectedToolLabel = [...annotateTools, ['signature', 'advanced.toolSignature'], ['select', 'advanced.toolSelect']].find(([value]) => value === tool)?.[1] || 'advanced.drawText'

  return (
    <ToolShell title={t(details.title)} description={t(details.description)} accent={details.accent}>
      <div className="pdf-tool-home-link"><Link to="/"><ArrowLeft size={16} /> {t('advanced.backHome')}</Link></div>
      <div className="advanced-tool-layout">
        <div className="advanced-tool-upload">
          <FileUploader
            accept=".pdf,application/pdf"
            files={upload.files}
            onFiles={handleUpload}
            onRemove={removeFile}
            title="common.dropPdf"
            subtitle="common.choosePdfDevice"
          />
          {file && <div className="selected-meta pdf-file-meta"><strong>{file.name}</strong><span>{t('advanced.pdfSelected', { size: formatFileSize(file.size) })}</span></div>}
          {upload.error && <div className="alert error">{t(upload.error)}</div>}
        </div>

        {file && (mode === 'annotate' || mode === 'sign' || mode === 'fill') && (
          <div className="advanced-tool-controls">
            {mode === 'annotate' && (
              <>
                <h3>{t('advanced.annotationTools')}</h3>
                <div className="pdf-tool-buttons">
                  {annotateTools.map(([value, labelKey]) => <button key={value} type="button" className={tool === value ? 'active' : ''} onClick={() => setTool(value)}>{t(labelKey)}</button>)}
                </div>
                {(tool === 'text' || tool === 'comment') && <label className="control-label">{t(tool === 'comment' ? 'advanced.comment' : 'advanced.text')}<input value={text} onChange={(event) => setText(event.target.value)} placeholder={t(tool === 'comment' ? 'advanced.writeNote' : 'advanced.placeText')} maxLength="300" /></label>}
                <div className="annotation-settings">
                  <label className="control-label">{t('common.color')}<input type="color" value={color} onChange={(event) => setColor(event.target.value)} /></label>
                  <label className="control-label">{t('common.textSize')}<input type="number" min="8" max="72" value={fontSize} onChange={(event) => setFontSize(event.target.value)} /></label>
                </div>
              </>
            )}

            {mode === 'sign' && (
              <>
                <h3>{t('advanced.createSignature')}</h3>
                <div className="signature-tabs">
                  <button type="button" className={tool === 'signature' ? 'active' : ''} onClick={() => setTool('signature')}>
                    <PenLine size={16} /> {t('advanced.signatureTab')}
                  </button>
                  <button type="button" className={tool === 'initials' ? 'active' : ''} onClick={() => setTool('initials')}>
                    <Type size={16} /> {t('advanced.initialsTab')}
                  </button>
                </div>
                {tool === 'signature' && (
                  <SignatureCreator value={signature} onChange={setSignature} />
                )}
                {tool === 'initials' && (
                  <SignatureCreator value={initials} onChange={setInitials} isInitials />
                )}
                <div className="signature-actions">
                  <button type="button" className={tool === 'signature' ? 'active' : ''} onClick={() => setTool('signature')}>{t('advanced.placeSignature')}</button>
                  <button type="button" className={tool === 'initials' ? 'active' : ''} onClick={() => setTool('initials')}>{t('advanced.placeInitials')}</button>
                  <button type="button" className={tool === 'select' ? 'active' : ''} onClick={() => setTool('select')}>{t('advanced.moveResize')}</button>
                </div>
                <label className="pdf-form-checkbox"><input type="checkbox" checked={signatureDateEnabled} onChange={(event) => setSignatureDateEnabled(event.target.checked)} /><span>{t('advanced.addSigningDate')}</span></label>
                {signatureDateEnabled && (
                  <>
                    <label className="control-label">{t('advanced.signingDate')}<input type="date" value={signatureDate} onChange={(event) => setSignatureDate(event.target.value)} /></label>
                    <label className="control-label">{t('advanced.dateFormat')}<select value={signatureDateFormat} onChange={(event) => setSignatureDateFormat(event.target.value)}><option value="MM/DD/YYYY">MM/DD/YYYY</option><option value="DD/MM/YYYY">DD/MM/YYYY</option><option value="YYYY-MM-DD">YYYY-MM-DD</option><option value="MMMM D, YYYY">Month D, YYYY</option></select></label>
                  </>
                )}
                <label className="control-label inline">
                  <Palette size={16} />
                  <input type="color" value={signatureColor} onChange={(e) => setSignatureColor(e.target.value)} />
                  <span>{t('advanced.signatureColor')}</span>
                </label>
                <label className="control-label inline">
                  <Minus size={14} />
                  <input type="range" min="50" max="200" value={signatureSize} onChange={(e) => setSignatureSize(Number(e.target.value))} />
                  <Plus size={14} />
                  <span>{t('advanced.signatureSize')}: {signatureSize}%</span>
                </label>
                <div className="limitation">{t('advanced.signatureDisclaimer')}</div>
              </>
            )}

            {mode === 'fill' && (
              <>
                <h3>{t('advanced.completeFields')}</h3>
                {fieldLoading && <div className="pdf-editor-loading">{t('advanced.detectingFields')}</div>}
                {fieldError && <div className="alert error">{resolveMessage(t, fieldError)}</div>}
                {!fieldLoading && !fieldError && fields.length === 0 && <div className="alert">{t('advanced.noFields')}</div>}
                {fields.length > 0 && <div className="pdf-form-fields">{fields.map((field) => <FormField key={field.name} field={field} value={values[field.name]} onChange={updateValue} />)}</div>}
                <label className="control-label">{t('advanced.textToAdd')}<input value={text} onChange={(event) => setText(event.target.value)} placeholder={t('advanced.clickToPlace')} maxLength="300" /></label>
                <div className="annotation-settings">
                  <label className="control-label">{t('common.textColor')}<input type="color" value={color} onChange={(event) => setColor(event.target.value)} /></label>
                  <label className="control-label">{t('common.textSize')}<input type="number" min="8" max="72" value={fontSize} onChange={(event) => setFontSize(event.target.value)} /></label>
                </div>
              </>
            )}
          </div>
        )}

        {file && (mode === 'annotate' || mode === 'sign' || mode === 'fill') && (
          <div className="advanced-tool-preview">
            <div className="preview-heading">
              <h3>{t(mode === 'annotate' ? 'advanced.annotatePreview' : mode === 'sign' ? 'advanced.placeSignaturePreview' : 'advanced.pdfPreview')}</h3>
              <span>{mode === 'sign' || mode === 'annotate' ? t('advanced.active', { tool: t(selectedToolLabel) }) : t('advanced.clickToPlaceText')}</span>
            </div>
            <PdfCanvasEditor
              key={editorKey}
              file={file}
              tool={tool}
              text={text}
              color={color}
              fontSize={fontSize}
              signature={signature}
              signatureDate={signatureDateEnabled ? signatureDate : ''}
              onItemsChange={setAnnotations}
            />
          </div>
        )}

        {file && (mode === 'protect' || mode === 'unlock') && (
          <div className="advanced-tool-preview">
            <div className="preview-heading"><h3>{t('advanced.pdfPreview')}</h3><span>{result ? t('advanced.processedDocument') : t('advanced.originalDocument')}</span></div>
            <PDFPreview file={result || file} />
          </div>
        )}
      </div>

      {file && mode === 'protect' && (
        <div className="security-settings">
          <h3>{t('advanced.openingPassword')}</h3>
          <p>{t('advanced.passwordInstructions')}</p>
          <div className="security-password-fields">
            <PasswordInput id="protect-password" label={t('advanced.password')} autoComplete="new-password" value={password} onChange={setPassword} visible={passwordVisible} onToggle={() => setPasswordVisible((visible) => !visible)} />
            <PasswordInput id="protect-password-confirmation" label={t('advanced.confirmPassword')} autoComplete="new-password" value={confirmation} onChange={setConfirmation} visible={confirmationVisible} onToggle={() => setConfirmationVisible((visible) => !visible)} />
          </div>
          {confirmation && password !== confirmation && <div className="alert error">{t('advanced.passwordMismatch')}</div>}
          <div className="password-rules">
            {passwordRules.map(([rule, label]) => {
              const valid = rule === 'length' ? password.length >= 8
                : rule === 'upper' ? /[A-Z]/.test(password)
                  : rule === 'lower' ? /[a-z]/.test(password)
                    : /\d/.test(password)
              return <span className={valid ? 'valid' : ''} key={rule}><Check size={14} /> {t(label)}</span>
            })}
          </div>
          <h4>{t('advanced.restrictPermissions')}</h4>
          <div className="permission-options">
            {[
              ['printing', 'advanced.allowPrinting'],
              ['copying', 'advanced.allowCopying'],
              ['modifying', 'advanced.allowEditing'],
            ].map(([key, labelKey]) => <label key={key}><input type="checkbox" checked={permissions[key]} onChange={(event) => setPermissions((current) => ({ ...current, [key]: event.target.checked }))} />{t(labelKey)}</label>)}
          </div>
          <div className="limitation">{t('advanced.permissionDisclaimer')}</div>
        </div>
      )}

      {file && mode === 'unlock' && (
        <div className="security-settings">
          <h3>{t('advanced.existingPassword')}</h3>
          <p>{t('advanced.authorizedUnlock')}</p>
          <PasswordInput id="unlock-password" label={t('advanced.pdfPassword')} autoComplete="current-password" value={password} onChange={setPassword} visible={passwordVisible} onToggle={() => setPasswordVisible((visible) => !visible)} />
        </div>
      )}

      {file && mode === 'fill' && fields.length > 0 && <div className="limitation">{t('advanced.xfaNote')}</div>}
      {busy && <ProgressBar progress={progress} label="advanced.processingLocal" />}
      {error && <div className="alert error" role="alert">{resolveMessage(t, error)}</div>}
      {message && <div className="alert success" role="status">{resolveMessage(t, message)}</div>}
      {result && <div className="result-preview"><div className="preview-heading"><h3>{t('advanced.resultPreview')}</h3><span>{formatFileSize(result.size)}</span></div><PDFPreview file={result} /></div>}
      <div className="action-row">
        <button
          type="button"
          className="primary-button"
          disabled={!file || busy || (mode === 'protect' && (!passwordValid || password !== confirmation)) || (mode === 'sign' && !annotations.some((item) => item.type === 'signature')) || (mode === 'fill' && fieldLoading)}
          onClick={process}
        >
          {busy ? t('advanced.processing') : mode === 'annotate' ? t('advanced.saveAnnotations') : mode === 'fill' ? t('advanced.saveFilled') : mode === 'sign' ? t('advanced.saveSigned') : mode === 'protect' ? t('advanced.encrypt') : t('advanced.unlock')}
        </button>
        {result && <DownloadButton blob={result} filename={downloadName} />}
        <button className="text-button" type="button" onClick={reset}>{t('common.reset')}</button>
        <Link className="text-button back-home-secondary" to="/">{t('advanced.backHome')}</Link>
      </div>
    </ToolShell>
  )
}
