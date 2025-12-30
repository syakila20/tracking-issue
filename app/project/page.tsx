import Image from "next/image";
import SvgUserTag from "../icon/user-tag";
import { Avatar, AvatarGroup } from "flowbite-react";
import { CardProject } from "../components/Project/Card";

const ProjectdPage = () => {
  return (
    <>
      <CardProject
        title="Marketing"
        createdAt="10 Oktober 2025"
        createdBy="Santoso Island"
        progress={50}
      />
    </>
  );
};

export default ProjectdPage;
