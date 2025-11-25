import { Trash2 } from "lucide-react";

export default function ConfirmModal({
  open,
  title = "Confirm Delete?",
  message = "This action can't be undone.",
  confirmText = "Yes",
  cancelText = "No",
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="dark:bg-[#363636] w-[327px] text-white p-6 rounded-xl">
        <div className="flex justify-center mb-4">
          <div className="w-10 h-10 dark:bg-[#363636] mt-4 text-white rounded-full flex items-center justify-center">
            <div className="flex justify-center mb-4">
              <Trash2
                size={24}
                className=" w-10 h-10 bg-[#E71616] text-white rounded-full  p-2"
              />
            </div>
          </div>
        </div>

        <h3 className="text-center font-semibold text-[16px] mb-4">{title}</h3>

        <p className="text-center text-[12px] mb-6">{message}</p>

        <div className="flex justify-between">
          <a
            type="button"
            onClick={onCancel}
            className="w-[124px] p-2 bg-[#ffffff] text-black rounded-md flex justify-center items-center"
          >
            {cancelText}
          </a>
          <a
            type="button"
            onClick={onConfirm}
            className="w-[124px] p-2 justify-center items-center bg-[#000000] text-white rounded-md flex"
          >
            {confirmText}
          </a>
        </div>
      </div>
    </div>
  );
}
