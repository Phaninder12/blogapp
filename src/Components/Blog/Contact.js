import React from 'react'
import SendEnquiry from './SendEnquiry'

const Contact = () => {
  return (
    <section className="container py-5">
      {/* Section Title */}
      <div className="text-center mb-4">
        <h2 className="fw-bold">Contact Us</h2>
        <p className="text-muted">We'd love to hear from you! Reach out any time.</p>
      </div>

      {/* Contact Form + Info */}
      <div className="row justify-content-center">
        {/* Left: Form */}
        <div className="col-md-7 mb-4">
          <div className="p-4 border rounded shadow-sm bg-light">
            <SendEnquiry />
          </div>
        </div>

        {/* Right: Contact Info */}
        <div className="col-md-5">
          <h5 className="fw-semibold">Our Office</h5>
          <p>
            Nandu Mens Pg,<br />Patrika Nagar, India - 500081
          </p>

          <h5 className="fw-semibold mt-4">Call Us</h5>
          <p>+91 9010044227</p>

          <h5 className="fw-semibold mt-4">Email</h5>
          <p>karriphaninderreddy@gmail.com</p>
        </div>
      </div>

      {/* Embedded Google Map */}
      <div className="row mt-5">
        <div className="col-12">
          <h5 className="fw-semibold mb-3 text-center">Find Us Here</h5>
          <div className="ratio ratio-16x9">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30450.34840953564!2d78.3764706939431!3d17.445658463521855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93de5b0d7499%3A0x8367370159af8b46!2sNANDU%20MENS%20PG(AC%2FNON%20AC)!5e0!3m2!1sen!2sin!4v1755232042245!5m2!1sen!2sin"
              style={{
                border: 0,
                width: "100%",
                height: "450px",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
