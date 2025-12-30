/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import React, { useState } from "react";

interface IModal {
  show: boolean;
  setShow: () => void;
  title: string;
  onOK: () => void;
  onCancel: () => void;
  onOkText?: string;
  onCancelText?: string;
  children: any;
}

const ComponentModal: React.FunctionComponent<IModal> = (props) => {
  return (
    <>
      <Modal size="5xl" show={props?.show} onClose={props?.setShow}>
        <ModalHeader>{props?.title}</ModalHeader>
        <ModalBody>
          <div className="">{props?.children}</div>
        </ModalBody>
        <ModalFooter className="z-10 flex- justify-end">
          <Button className="cursor-pointer" onClick={props?.onOK}>
            {props?.onOkText || "Simpan"}
          </Button>
          <Button
            className="cursor-pointer"
            color="alternative"
            onClick={props?.onCancel}
          >
            {props?.onOkText || "Batal"}
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default ComponentModal;
