import React, { useState } from 'react'

function Hero() {
    const [amount, setamount] = useState('')
    const [discount, setdiscount] = useState('')
    const [result, setresult] = useState('')
    const [amountpaid, setamountpaid] = useState('')

    function calculatediscount() {

        if (amount == '' || discount == '') {
            alert("please enter value")
        } else {
            const calc = (amount * discount) / 100;
            setresult(calc)

            const amountpaid = (amount - calc)
            setamountpaid(amountpaid)


        }


    }

    function resetfield() {
        setamount('')
        setdiscount('')
        setamountpaid ('')
        setresult('')
        

    }






    return (
       <div className='min-h-screen bg-sky-900 flex items-center justify-center p-4'>
            <div className='bg-white shadow-2xl rounded-3xl flex flex-col md:flex-row w-full max-w-4xl overflow-hidden'>
                
                {/* LEFT SIDE: INPUTS */}
                <div className='p-10 w-full md:w-1/2'>
                    <h2 className='text-3xl font-extrabold text-slate-800 mb-6'>Discount <span className='text-sky-600'>Calculator</span></h2>
                    
                    <div className='space-y-5'>
                        <div>
                            <label className='block text-sm font-semibold text-slate-600 mb-2'>Original Amount</label>
                            <input 
                                value={amount} 
                                onChange={(e) => setamount(e.target.value)} 
                                className='w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-sky-500 transition-all' 
                                type="number" 
                                placeholder='e.g. 1000' 
                            />
                        </div>

                        <div>
                            <label className='block text-sm font-semibold text-slate-600 mb-2'>Discount Percentage (%)</label>
                            <input 
                                value={discount} 
                                onChange={(e) => setdiscount(e.target.value)} 
                                className='w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-sky-500 transition-all' 
                                type="number" 
                                placeholder='e.g. 20' 
                            />
                        </div>

                        <div className='flex gap-3 pt-4'>
                            <button 
                                onClick={calculatediscount} 
                                className='flex-1 bg-sky-600 text-white font-bold py-3 rounded-xl hover:bg-sky-700 transition-colors shadow-lg shadow-sky-200'
                            >
                                Calculate
                            </button>
                            <button 
                                onClick={resetfield} 
                                className='px-6 bg-slate-200 text-slate-600 font-bold py-3 rounded-xl hover:bg-slate-300 transition-colors'
                            >
                                Reset
                            </button>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE: RESULTS */}
                <div className='bg-sky-600 p-10 w-full md:w-1/2 text-white flex flex-col justify-center'>
                    <h3 className='text-xl font-medium opacity-80 mb-8'>Summary</h3>
                    
                    <div className='space-y-8'>
                        <div className='flex justify-between items-center border-b border-sky-500 pb-4'>
                            <p className='text-lg'>Actual Amount</p>
                            <p className='text-2xl font-bold'>{amount || '0'}</p>
                        </div>

                        <div className='flex justify-between items-center border-b border-sky-500 pb-4'>
                            <p className='text-lg'>You Save</p>
                            <p className='text-2xl font-bold text-sky-200 text-white'> {result}</p>
                        </div>

                        <div className='bg-sky-700 p-6 rounded-2xl'>
                            <p className='text-sm uppercase tracking-widest opacity-70 mb-1'>Total Amount Paid</p>
                            <p className='text-5xl font-black'>{amountpaid}</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>

    )
}

export default Hero
