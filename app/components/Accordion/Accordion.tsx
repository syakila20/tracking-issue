/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/static-components */
import { useRef, useState, useEffect } from "react";

export interface AccordionItemData {
  title: string;
  content: React.ReactNode;
  className?: string;
  buttonClassName?: string;
  contentClassName?: string;
}

export type IconPosition = "left" | "right";

interface AccordionProps {
  items: AccordionItemData[];
  toggleIcon?: React.ReactNode;
  iconPosition?: IconPosition;
  itemClassName?: string;
  buttonClassName?: string;
  contentClassName?: string;
  defaultOpenIndexes?: number[];
}

interface AccordionItemProps {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  toggleIcon?: React.ReactNode;
  iconPosition: IconPosition;
  className?: string;
  buttonClassName?: string;
  contentClassName?: string;
}

const DefaultIcon = () => <span className="inline-block">▼</span>;

const AccordionItem: React.FC<AccordionItemProps> = ({
  title,
  isOpen,
  onToggle,
  children,
  toggleIcon,
  iconPosition,
  className,
  buttonClassName,
  contentClassName,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState<string>("0px");

  // Update maxHeight after render
  useEffect(() => {
    if (contentRef.current) {
      setMaxHeight(isOpen ? `${contentRef.current.scrollHeight}px` : "0px");
    }
  }, [isOpen]);

  const IconWrapper = () => (
    <span
      className={`transition-transform duration-500 ease-in-out flex-shrink-0 cursor-pointer ${
        isOpen ? "rotate-180" : ""
      }`}
    >
      {toggleIcon || <DefaultIcon />}
    </span>
  );

  return (
    <div className={`mb-2 overflow-hidden ${className}`}>
      <button
        type="button"
        onClick={onToggle}
        className={`w-full cursor-pointer flex items-center gap-3 p-4 text-left font-medium ${buttonClassName}`}
      >
        {iconPosition === "left" && <IconWrapper />}
        <span className="flex-1">{title}</span>
        {iconPosition === "right" && <IconWrapper />}
      </button>

      <div
        ref={contentRef}
        className={`overflow-hidden transition-all duration-300 ease-in-out ${contentClassName}`}
        style={{
          maxHeight,
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="p-4 pt-0">{children}</div>
      </div>
    </div>
  );
};

const Accordion: React.FC<AccordionProps> = ({
  items,
  toggleIcon,
  iconPosition = "right",
  itemClassName,
  buttonClassName,
  contentClassName,
  defaultOpenIndexes = [],
}) => {
  const [openIndexes, setOpenIndexes] = useState<number[]>(defaultOpenIndexes);

  const toggleItem = (index: number) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="w-full">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          isOpen={openIndexes.includes(index)}
          onToggle={() => toggleItem(index)}
          toggleIcon={toggleIcon}
          iconPosition={iconPosition}
          className={`${itemClassName || ""} ${item.className || ""}`}
          buttonClassName={`${buttonClassName || ""} ${
            item.buttonClassName || ""
          }`}
          contentClassName={`${contentClassName || ""} ${
            item.contentClassName || ""
          }`}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
};

export default Accordion;
