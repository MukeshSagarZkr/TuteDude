/*
 - accept childens (what to render) and portalId (where to render)
 - create or find portal container in DOM
 - use useRef to persists the container reference
 - clean up when the component unmounts
 - use React's createPortal to do the actual rendering
*/

import {useEffect, useState} from 'react';
import {createPortal} from 'react-dom';

const Portal = ({children, portalId = 'portal-root'}) => {
    const [portalContainer, setPortalContainer] = useState(null);
    
    /*
        - check if portal container already exists
        - if not, create one and add it to the dom
        - store the conatiner reference
        - clean up when the component unmounts
    */

    useEffect(()=> {
        let container = document.getElementById(portalId);
        if (!container){
            container = document.createElement('div');
            container.id = portalId;
            document.body.appendChild(container);
        }
        
        setPortalContainer(container);

        return ()=> {
            if (container && container.children.length === 0) {
                document.body.removeChild(container);
            }
        }
    },[portalId]);

    if (!portalContainer)
        return null;

    return createPortal(children, portalContainer);
};

export default Portal;
