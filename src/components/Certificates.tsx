import React from "react";

const Certificates = () => {
  return (
    <section id="Certificates" className="min-h-screen bg-[#112240] text-white px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-[#64FFDA] mb-8 border-b border-gray-600 pb-2">
          Certificates
        </h2>
         {/* Certified */}
                  <div className="mb-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                      {[
                        {
                          id: 1,
                          title: "MERN COmpletion from BR Softech",
                          pdf: "mern_completion.pdf",
                        },
                        {
                          id: 2,
                          title: "BR Softech Workshop",
                          pdf: "mern_workshop1.pdf",
                        },
                        {
                          id: 3,
                          title: "BR Softech",
                          pdf: "mern_workshop(2).pdf",
                        },
                        {
                          id: 4,
                          title: "Digital Marketing Internship",
                          pdf: "digital_marketing_intern.pdf",
                        },
                        {
                          id: 5,
                          title: "CyberSecurity Internship from MicroSoft And ICTACADEMY ",
                          pdf: "m.s._cyber_security.pdf",
                        },
                        {
                          id: 6,
                          title: "CyberSecurity Internship from Deloitte",
                          pdf: "cyber_security_certificate.pdf",
                        },
                        {
                          id: 7,
                          title: "Data Analytics",
                          pdf: "data_analytic.pdf",
                        },
                        {
                          id: 8,
                          title: "Power Bi Course from Simplilearn",
                          pdf: "power_bi.pdf",
                        },
                        {
                          id: 9,
                          title: "Goverment internship offer",
                          pdf: "Goverment_intern.pdf",
                        },
                        {
                          id: 10,
                          title: "RBI Quiz Competition",
                          pdf: "RBI.pdf",
                        },
                        {
                          id: 11,
                          title: "HealthCare",
                          pdf: "HealthCare.pdf",
                        },
                        {
                          id: 12,
                          title: "Dictrict Competeion winner",
                          pdf: "District.pdf",
                        }
                        
                        
                      ].map((cert) => (
                        <div key={cert.id} className="bg-white shadow rounded-lg p-4 hover:shadow-lg text-center">
                          <iframe
                            src={cert.pdf}
                            title={cert.title}
                            className="w-full h-64 rounded border border-gray-300"
                          ></iframe>
                          <h3 className="mt-2 font-medium text-gray-700">{cert.title}</h3>
                          <a
                            href={cert.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-block bg-green-500 text-white py-1 px-3 rounded hover:bg-green-900"
                          >
                            View Full
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
      </div>
    </section>
  );
};

export default Certificates;
