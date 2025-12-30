import React, { ReactNode, ReactElement, Children } from "react";
import clsx from "clsx";

interface ButtonGroupProps {
  children: ReactNode; // Bisa menerima berbagai jenis elemen
  className?: string; // Class untuk wrapper
  buttonClassName?: string; // Class untuk tombol
  buttonHeight?: string; // Custom height untuk tombol
  buttonColor?: string; // Custom color untuk tombol
}

const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  className,
  buttonClassName,
  buttonHeight = "py-2 px-4", // Default padding
  buttonColor, // Default background color
}) => {
  return (
    <div className={clsx("flex rounded-md ", className)}>
      {/* Menangani setiap child dan memastikan child adalah button */}
      {Children.map(children, (child, index) => {
        // Pastikan child adalah elemen yang valid dan merupakan <button>
        if (React.isValidElement(child) && child.type === "button") {
          // Clone elemen child dan menambahkan class
          return React.cloneElement(
            child as ReactElement<React.ComponentProps<"button">>,
            {
              className: clsx(
                "text-white hover:bg-blue-800 focus:outline-none cursor-pointer border",
                buttonHeight,
                buttonColor,
                buttonClassName,
                index === 0 && "rounded-l-md", // Tombol pertama, sudut kiri bulat
                index === Children.count(children) - 1 && "rounded-r-md" // Tombol terakhir, sudut kanan bulat
              ),
            }
          );
        }
        return child; // Jika bukan tombol, kembalikan child seperti semula
      })}
    </div>
  );
};

export default ButtonGroup;
