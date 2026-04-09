import { useState } from "react";

const Component = ({title,children}) => {
    const [isOpen,setIsOpen] = useState(false);

    return(
        <div>
            <button onClick={()=> setIsOpen(!isOpen)}>
                {title} {isOpen ? '-' : '+'}
                {/* condition ? valueIfTrue : valueIfFalse 
                 this is called TERNARY OPERATION  */}

            </button>
            {isOpen && <div>{children}</div>}
            {/* && is called short circuit */}
        </div>
    )
};

const Collapsible = () => {
    return(
        <div>
            <Component title="Section 1">
                <div>This is the content of section 1</div>
            </Component>
            <Component title="Section 2">
                <div> This is the content of  section 2</div>
            </Component>
        </div>
    );
};

export default Collapsible;