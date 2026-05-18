import React from 'react'

const Details = ({specifications}) => {
    return (
        <main className='w-full center mt-5 '>
            <div className='screen default rounded-2xl p-5 text-lg'>
                <table>
                    <thead className='border-b border-white/60'>
                        <tr><td>Product Details</td></tr>
                    </thead>
                    <tbody>
                        {
                        Object.keys(specifications).map((key,idx)=>(
                            <tr key={idx}>
                            <td>{key}</td>
                            <td>{specifications[key]}</td>
                             </tr>
                        ))
                        }
                    </tbody>
                </table>
            </div>
        </main>

    )
}

export default Details