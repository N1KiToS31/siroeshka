import {useEffect} from "react";
import '../../styles/ui/overlay.css'

export function Overlay({isOpen, onClose}) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen])
    return (
        <div className={`overlay ${isOpen ? 'open' : ''}`}
             onClick={onClose}
        />
    )
}