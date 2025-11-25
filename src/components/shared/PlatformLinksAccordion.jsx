"use client";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Eye, Pencil, Trash2 } from "lucide-react";
import ConfirmModal from "./ConfirmModal";
import { useState } from "react";
import { toggleLinkVisibility } from "@/app/stores/slices/profileSlice";
import { useDispatch } from "react-redux";

export default function PlatformLinksAccordion({ platformLinks, onDelete }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [linkToDelete, setLinkToDelete] = useState(null);
  const dispatch = useDispatch();
  const handleVisibilityToggle = (id) => {
    dispatch(toggleLinkVisibility(id)); // Dispatch visibility toggle action
  };
  const openDeleteModal = (linkId) => {
    setLinkToDelete(linkId);
    setIsModalOpen(true);
  };
  const handleDelete = () => {
    if (linkToDelete) {
      onDelete(linkToDelete);
      closeDeleteModal();
    }
    setIsModalOpen(false);
  };
  const closeDeleteModal = () => {
    setShowDelete(false);
    setLinkId(null);
  };
  return (
    <>
      <ConfirmModal
        open={isModalOpen}
        onConfirm={handleDelete}
        onCancel={() => setIsModalOpen(false)}
      />

      <Accordion type="multiple" collapsible defaultValue={["platformLinks"]}>
        <AccordionItem value="platformLinks" className="border-none">
          <AccordionTrigger className="text-black dark:text-white text-[14px] font-medium">
            Platform Links
          </AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-3 mt-3">
              {(platformLinks || []).map((link, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-[#F5F5F5] dark:bg-[#2A2A2A] rounded-lg p-3 hover:bg-gray-200 dark:hover:bg-[#333333] transition-all"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={link.icon}
                      alt={link.name}
                      className="w-7 h-7 rounded-md"
                    />
                    <div>
                      <p className="text-black dark:text-white text-sm font-semibold">
                        {link.name}
                      </p>
                      <p className="text-gray-700 dark:text-gray-400 text-xs truncate max-w-[200px]">
                        {link.url}
                      </p>
                    </div>
                  </div>

                  {/* right section */}
                  <div className="flex items-center gap-3 text-gray-300">
                    <a
                      type="button"
                      onClick={() => handleVisibilityToggle(link.id)}
                      className="p-2  bg-[#ffffff]/10 hover:bg-[#4A4A4A] transition rounded-2xl"
                    >
                      <Eye size={18} className="text-white" />
                    </a>
                    <a
                      type="button"
                      className="p-2  bg-[#ffffff]/10 hover:bg-[#4A4A4A] transition rounded-2xl"
                    >
                      <Pencil size={18} className="text-white" />
                    </a>
                    <a
                      type="button"
                      onClick={() => openDeleteModal(link.id)}
                      className="p-2  bg-[#ffffff]/10 hover:bg-[#4A4A4A] transition rounded-2xl"
                    >
                      <Trash2 size={18} className="text-white" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </>
  );
}
