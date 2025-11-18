// React is available as a global constant named React.

import { TERMS_AND_CONDITIONS } from "../../utilities/termsAndConditions.constants";

// Usage example:
const styles = {
    modal: {
        backgroundColor: 'white',
    },
    modalOverlay: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)'
    },
    modalTitle: {
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
    },
}

//child
export const Modal = ({
    title,
    isShown,
    confirmText = "Yes",
    cancelText = "No",
    onClose,
    persistent = false,
}: { title: String, isShown: Boolean, confirmText?: String, cancelText?: String, onClose: (isConfirmed: Boolean) => void, persistent?: Boolean }) => {


    return <div className={`w-screen h-screen absolute top-0 left-0 min-w-screen min-h-screen ${isShown ? 'absolute' : 'hidden'}`}>
        <div className="modal-overlay bg-[#000000CC] absolute w-full h-full z-10" onClick={() => !persistent && onClose(false)} />
        <div className="modal absolute bg-white flex flex-col gap-[10px] min-w-1/6 max-h-[90%] max-w-[90%] p-[30px] z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" >
            <h2 className="flex-1 font-bold text-[18px] truncate min-h-5">{title}</h2>
            {!persistent && <img src="/src/assets/xmark-solid-full.svg" width={24} height={24} className=" cursor-pointer absolute top-[5px] right-[5px]" onClick={() => onClose(false)} />}
            <div className="flex-1 overflow-y-auto">
                <div dangerouslySetInnerHTML={{__html: TERMS_AND_CONDITIONS}}/>
            </div>
            <div className="flex flex-row items-center gap-[10px] self-end max-h-full">
                <button onClick={() => onClose(false)} className="h-10 border p-4 rounded-2xl flex flex-row items-center cursor-pointer">
                    {cancelText}
                </button>
                <button onClick={() => onClose(true)} className="h-10 border p-4 rounded-2xl flex flex-row items-center cursor-pointer">
                    {confirmText}
                </button>
            </div>
        </div>
    </div>
};