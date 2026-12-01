"use client";

import React, {useCallback, useState} from 'react';
import {useDropzone} from "react-dropzone";
import { Button } from './ui/button';
import { cn } from 'cn';
import Image from 'next/image';
import { convertFileToUrl, getFileType } from '@/lib/utils';
import Thumbnail from './Thumbnail';

interface Props {
  ownerId: string,
  accountId: string,
  className?: string,
}

const FileUploader = ({ownerId, accountId, className}: Props) => {

  const [files, setFiles] = useState<File[]>([]);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setFiles(prevFiles => [...prevFiles, ...acceptedFiles]);
  }, []);

  const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop});

  return (
    <div {...getRootProps()} className='cursor-pointer'>
      <input {...getInputProps()} />
      <Button type='button' className={cn('uploader-button', className)}>
        <Image src="/assets/icons/upload.svg" alt='upload' width={24} height={24} />
        <p>Upload</p>
      </Button>

      {files.length > 0 && 
        <ul className='uploader-preview-list'>
          <h4 className='h4 text-gray-500'>Uploading</h4>
          {files.map((file, index) => {
            const {type, extension} = getFileType(file.name);

            return (
              <li key={`${file.name}-${index}`} className='uploader-preview-item h5'>
                <div className="flex items-center gap-3">
                    <Thumbnail type={type} extension={extension} url={convertFileToUrl(file)} />
                    <div className='preview-item-name subtitle-2'>
                        {file.name}
                        <Image src="/assets/icons/file-loader.gif" width={24} height={24} alt="Loader" className='w-auto h-auto' />
                    </div>
                </div>
              </li>
            )
          })}
        </ul>
      }

      {isDragActive ? (
        <p>Drop the files here...</p>
      ) : (
        <p>Drag drop some files here.</p>
      )}
    </div>
  )
}

export default FileUploader
