

function InputForm(props) {
    
    return (
        <div className="mb-3">
                <label className="form-label">{props.label}</label>
                <input type={props.type || "text"}
                className="form-control"  
                name={props.name} 
                value={props.value} 
                
                onChange={ props.onChange} 
                />
                
            </div>
    )
}

export default InputForm