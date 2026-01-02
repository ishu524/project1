import React from 'react'

function About() {
  return (
    <>
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

          <h1 className="text-4xl font-bold text-center text-gray-900 mb-6">
            About Us
          </h1>

          <p className="text-center text-lg text-gray-600 mb-8">
            Welcome to <span className="font-semibold text-blue-600">Lumves CRM</span>,
            a platform built to simplify business management and improve customer relationships.
          </p>

          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-blue-600 mb-2">
                About the Founder
              </h2>
              <p className="leading-relaxed">
                <span className="font-semibold">Tushar</span> is the founder and owner of Lumves CRM.
                With a strong passion for technology and business solutions, he created
                this platform to help companies manage their operations more efficiently.
              </p>
            </div>

            <p className="leading-relaxed">
              His vision is to provide smart, reliable, and user-friendly tools that
              support business growth, improve productivity, and enhance customer satisfaction.
            </p>

            <div>
              <h2 className="text-2xl font-semibold text-blue-600 mb-2">
                Our Mission
              </h2>
              <p className="leading-relaxed">
                To deliver powerful CRM solutions that help businesses streamline their
                workflow, manage customers effectively, and achieve long-term success.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-blue-600 mb-3">
                Our Values
              </h2>
              <ul className="list-disc list-inside space-y-2">
                <li>Innovation & Technology</li>
                <li>Customer Satisfaction</li>
                <li>Transparency & Trust</li>
                <li>Continuous Improvement</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

    </>
  )
}

export default About
