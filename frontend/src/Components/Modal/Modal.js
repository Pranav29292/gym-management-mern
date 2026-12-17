import React from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import ReactDOM from "react-dom";

const Modal = ({ handleClose, content,header }) => {
  return ReactDOM.createPortal(
    <div className='w-full h-[100vh] fixed bg-black bg-opacity-50 text-black top-0 left-0 flex justify-center items-start z-50'>
      <div className='w-1/2 bg-white rounded-lg max-h-[90vh] overflow-y-auto p-5 mt-20'>
        <div className='flex justify-between items-center'>
          <div className='text-4xl font-semibold'>{header}</div>
          <div onClick={handleClose} className='cursor-pointer'>
            <ClearIcon sx={{ fontSize: "32px" }} />
          </div>
        </div>
        <div className='mt-10'>
          {content}
        </div>
      </div>
    </div>,
    document.getElementById("modal-root")
  );
};

export default Modal;


