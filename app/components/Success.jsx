import React from 'react'

const Success = () => {
  return (
     <section className='p-10'> 
      <div className="max-w-7xl mx-auto rounded-2xl py-16 bg-blue-600">
        <div className=" px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-2">Journey of our Success</h2>
            <p className="text-blue-200">Our results speak louder than words. Here’s why clients trust us:</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">85%</div>
              <p className="text-blue-200">Projects delivered successfully with glowing client feedback.</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <p className="text-blue-200">Clients who return for new projects and ongoing collaboration.</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">75%</div>
              <p className="text-blue-200">Faster delivery time compared to traditional outsourcing.</p>
            </div>
          </div>
        </div>
      </div>
     </section>
  )
}

export default Success