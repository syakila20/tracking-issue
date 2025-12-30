/* eslint-disable react-hooks/rules-of-hooks */
import { usePathname } from "next/navigation";

export const getLastPathname = () => {
  const pathname = usePathname();
  const splitPath = pathname?.split("/");
  const lastOfPath = splitPath[splitPath.length - 1];
  const secondOfPath = splitPath[1];

  return {
    lastOfPath,
    secondOfPath,
  };
};

export function isActivePath(currentPath: string, targetPath?: string) {
  if (!targetPath) return false;
  return currentPath === targetPath || currentPath.startsWith(targetPath + "/");
}
