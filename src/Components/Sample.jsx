function Sample(props){
 console.log(props)
    return(
        <>
        <div className="main">
            <div className="one">
        <h1>Company Name &nbsp; {props.data.company_name}</h1>
           <h1>Company Slogan &nbsp;{props.data.company_slogan}</h1> 
            <h1>Name &nbsp;{props.data.user_name}</h1> 
             <h1>Position &nbsp;{props.data.position}</h1> 
              <h1>Mobile &nbsp;{props.data.mobile}</h1> 
               <h1>Email &nbsp;{props.data.email}</h1> 
                <h1>Website &nbsp;{props.data.website}</h1> 
                 <h1>Address &nbsp;{props.data.address}</h1> 
                 </div>
          </div>
        </>
    )
}
export default Sample