import Portal from '../Portal/Portal';
import './Modal.css';

const Modal = ({isOpen, onClose, title, children}) => {
    if (!isOpen) return null;

    return (
        <Portal portalId="modal-root">
            <div className="modal-overlay" onClick={onClose}>
                <div className="modal-content" onClick={e => e.stopPropagation()}>
                    <div className="modal-header">
                        <h2>{title}</h2>
                        <button className="modal-close" onClick={onClose}>&times;</button>
                    </div>
                    <div className="modal-body">
                        {children}
                    </div>
                </div>
            </div>
        </Portal>
    );
};

export default Modal;
