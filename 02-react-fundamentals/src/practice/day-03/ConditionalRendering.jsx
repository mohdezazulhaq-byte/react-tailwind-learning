

function ConditionalRendering({isPaid}){
    
    return(
        <div className={isPaid ? 'bg-green-100 p-2 rounded-lg' : 'bg-red-100 p-2 p-2 rounded-lg'}>
            <h1>Fees Status</h1>
            {
                !isPaid && (
                    <p className="text-red-600">Payment is Pending.</p>
                )
            }

            <p className={isPaid ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>{isPaid ? 'Paid' : 'Pending' }</p>
        </div>
    )
}

export default ConditionalRendering;