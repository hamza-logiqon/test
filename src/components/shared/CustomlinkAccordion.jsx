"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Eye, Pencil, Trash2 } from "lucide-react";
import ConfirmModal from "./ConfirmModal";

export default function CustomLinkAccordion({ customLinks, onDelete }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [linkToDelete, setLinkToDelete] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [linkId, setLinkId] = useState(null);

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

      {/* Custom Links Accordion */}
      <Accordion type="multiple" collapsible>
        <AccordionItem value="customLinks" className="border-none">
          <AccordionTrigger className="text-black dark:text-white text-[14px] font-medium">
            Custom Links
          </AccordionTrigger>

          <AccordionContent>
            <div className="flex flex-col gap-4 mt-3">
              {(customLinks || []).map((link) => (
                <div
                  key={link.id}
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

                  <div className="flex items-center gap-3 text-gray-300">
                    <a
                      type="button"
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
