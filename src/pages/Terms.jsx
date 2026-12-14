import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'

export default function Terms() {
  const { t } = useTranslation()

  useEffect(() => {
    document.title = 'Terms of Service | PDF Kigali'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', 'Terms of Service for PDF Kigali - Free online PDF tools. By using our services, you agree to these terms.')
  }, [])

  return (
    <main className="terms-page">
      <div className="container">
        <h1>Terms of Service</h1>
        <p className="last-updated">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using PDF Kigali (the "Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, please do not use the Service.</p>
        </section>

        <section>
          <h2>2. Description of Service</h2>
          <p>PDF Kigali provides free, browser-based PDF processing tools including conversion, compression, merging, splitting, editing, signing, and translation. The Service runs primarily on your device using WebAssembly and JavaScript.</p>
        </section>

        <section>
          <h2>3. Privacy and Data Processing</h2>
          <ul>
            <li>Most tools process files entirely in your browser - no data is uploaded to our servers</li>
            <li>The Translate PDF tool sends extracted text to free translation APIs (MyMemory, LibreTranslate) directly from your browser</li>
            <li>We do not store, collect, or have access to your documents</li>
            <li>No account creation or personal information is required</li>
            <li>See our <a href="/privacy">Privacy Policy</a> for more details</li>
          </ul>
        </section>

        <section>
          <h2>4. Acceptable Use</h2>
          <p>You agree not to use the Service for:</p>
          <ul>
            <li>Any illegal or unauthorized purpose</li>
            <li>Uploading malware, viruses, or harmful code</li>
            <li>Processing copyrighted material without permission</li>
            <li>Attempting to reverse engineer or compromise the Service</li>
            <li>Automated scraping or excessive automated requests</li>
          </ul>
        </section>

        <section>
          <h2>5. Intellectual Property</h2>
          <p>The Service and its original content, features, and functionality are owned by PDF Kigali and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.</p>
        </section>

        <section>
          <h2>6. Disclaimer of Warranties</h2>
          <p>The Service is provided "AS IS" and "AS AVAILABLE" without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, non-infringement, or course of performance.</p>
          <p>PDF Kigali does not warrant that the Service will be uninterrupted, error-free, or free of viruses. PDF processing results may vary based on document complexity.</p>
        </section>

        <section>
          <h2>7. Limitation of Liability</h2>
          <p>In no event shall PDF Kigali be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use or inability to use the Service.</p>
        </section>

        <section>
          <h2>8. Third-Party Services</h2>
          <p>The Translate PDF feature uses third-party translation APIs (MyMemory, LibreTranslate). Your use of these features is subject to their respective terms of service and privacy policies. PDF Kigali is not responsible for third-party service availability or data handling.</p>
        </section>

        <section>
          <h2>9. Modifications to Service</h2>
          <p>We reserve the right to modify or discontinue the Service at any time without notice. We shall not be liable for any modification, suspension, or discontinuance of the Service.</p>
        </section>

        <section>
          <h2>10. Governing Law</h2>
          <p>These Terms shall be governed by and construed in accordance with applicable laws, without regard to conflict of law principles.</p>
        </section>

        <section>
          <h2>11. Contact Information</h2>
          <p>If you have any questions about these Terms, please contact us through our <a href="/contact">Contact page</a>.</p>
        </section>
      </div>
    </main>
  )
}