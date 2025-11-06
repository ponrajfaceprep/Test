
import React from 'react';

// Generic Icon Props
type IconProps = React.SVGProps<SVGSVGElement>;

// File/Folder Icons
export const VscFolder: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M1.5 2h5l2 2h6.5v9h-15v-11zM1.5 1a.5.5 0 00-.5.5v11a.5.5 0 00.5.5h14a.5.5 0 00.5-.5V4a.5.5 0 00-.5-.5h-6.828l-2-2H1.5z"></path></svg>
);
export const VscFile: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M3.5 1h7.586L15 4.414V15.5a.5.5 0 01-.5.5h-11a.5.5 0 01-.5-.5v-14a.5.5 0 01.5-.5zM4 2v13h8V5h-4V2H4z"></path></svg>
);
export const VscMarkdown: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M2.5 1h11a.5.5 0 01.5.5v13a.5.5 0 01-.5.5h-11a.5.5 0 01-.5-.5v-13a.5.5 0 01.5-.5zM3 2v12h10V2H3zm2.5 4L8 7.5l2.5-1.5v3L8 10.5 5.5 9V6zM12 4H9.5v5l2.5-1.5V4z"></path></svg>
);
export const VscJson: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M7 11.5a.5.5 0 00.5.5h1a.5.5 0 00.5-.5v-1a.5.5 0 00-.5-.5h-1a.5.5 0 00-.5.5v1zM7 6.5a.5.5 0 00.5.5h1a.5.5 0 00.5-.5v-1a.5.5 0 00-.5-.5h-1a.5.5 0 00-.5.5v1zm2 0a.5.5 0 01-.5-.5v-1a.5.5 0 01.5-.5h1a.5.5 0 01.5.5v1a.5.5 0 01-.5.5h-1zM5 6.5a.5.5 0 00.5.5h1a.5.5 0 00.5-.5v-1a.5.5 0 00-.5-.5h-1a.5.5 0 00-.5.5v1zM3 1h10a.5.5 0 01.5.5v13a.5.5 0 01-.5.5H3a.5.5 0 01-.5-.5v-13A.5.5 0 013 1zm1 1v12h8V2H4z"></path></svg>
);
export const VscCode: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M6.146 11.854l-4-4L1.5 8.5l4-4L6.146 3.854 2.854 7H13.146l-3.293-3.146.707-.707 4 4-.353.354.353.353-4 4-.707-.707L13.146 8H2.854l3.292 3.146-.707.708z"></path></svg>
);
export const VscTerminalPowershell: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M3 4.5l4 3-4 3v-6zm.5-1a.5.5 0 00-.5.5v6a.5.5 0 00.76.438l4-3a.5.5 0 000-.876l-4-3A.5.5 0 003.5 3.5zm4.869 9.336L9.42 12.5H12a1 1 0 001-1V4a1 1 0 00-1-1H4a1 1 0 00-1 1v2h.5V4.25a.25.25 0 01.25-.25h7.5a.25.25 0 01.25.25v7.5a.25.25 0 01-.25.25H9.596l1.242.414a.25.25 0 01.03.47l-2 1a.25.25 0 01-.367-.202z"></path></svg>
);
export const VscSymbolFile: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M3.5 1h7.586L15 4.414V15.5a.5.5 0 01-.5.5h-11a.5.5 0 01-.5-.5v-14a.5.5 0 01.5-.5zM4 2v13h8V5h-4V2H4zm1 7.5H6.5v-1H5v1zm3 0h1.5v-1H8v1zm-3 3H6.5v-1H5v1zm3 0h1.5v-1H8v1z"></path></svg>
);

// UI Icons
export const VscClose: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M8 6.586L4.707 3.293 3.293 4.707 6.586 8l-3.293 3.293 1.414 1.414L8 9.414l3.293 3.293 1.414-1.414L9.414 8l3.293-3.293-1.414-1.414L8 6.586z"></path></svg>
);

// Footer Icons
export const VscSourceControl: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M1.5 6.31a4.81 4.81 0 00-1 3.19A4.81 4.81 0 004 14a4.81 4.81 0 004.5-4.5v-3A1.5 1.5 0 007 5H5.5a3 3 0 01-3-3A3 3 0 014 .5a3 3 0 013 3V5H5.5A1.5 1.5 0 004 6.5v3a3 3 0 01-2.5 2.98V6.31zM11.5 2a3 3 0 00-3 3v5.5a3 3 0 003 3 3 3 0 003-3V5a3 3 0 00-3-3zm-1.5 3a1.5 1.5 0 011.5-1.5 1.5 1.5 0 011.5 1.5v5.5a1.5 1.5 0 01-1.5 1.5 1.5 1.5 0 01-1.5-1.5V5z"></path></svg>
);
export const VscError: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM0 8a8 8 0 1116 0A8 8 0 010 8zm8.016-4.5a.75.75 0 00-.75.75v4.484a.75.75 0 001.5 0V4.25a.75.75 0 00-.75-.75zm-.004 7.252a.998.998 0 100 1.996.998.998 0 000-1.996z"></path></svg>
);
export const VscWarning: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M1.5 13L8 1l6.5 12h-13zM8 2.236L2.691 12H13.31L8 2.236zM7 6v3h2V6H7zm0 4v2h2v-2H7z"></path></svg>
);
export const VscCheck: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M14.431 3.323l-8.47 8.47-4.47-4.47.707-.707 3.763 3.762 7.763-7.762.707.707z"></path></svg>
);
export const VscGithubInverted: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M8 0a8 8 0 00-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.68 7.68 0 012-.27c.67 0 1.34.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.2c0 .21.15.46.55.38A8.01 8.01 0 0016 8 8 8 0 008 0z"></path></svg>
);
export const VscMail: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M1.5 2h13a.5.5 0 01.5.5v11a.5.5 0 01-.5.5h-13a.5.5 0 01-.5-.5v-11a.5.5 0 01.5-.5zM2 3v.715l6 4.286 6-4.286V3H2zm12 10V4.31l-5.652 4.037a.5.5 0 01-.696 0L2 4.31V13h12z"></path></svg>
);
export const VscPerson: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 16 16" fill="currentColor" {...props}><path d="M8 8a3 3 0 100-6 3 3 0 000 6zM4.5 9a4.5 4.5 0 00-2.02 8.04C3.21 16.36 4.7 16 8 16c3.3 0 4.79.36 5.52.96A4.5 4.5 0 0011.5 9h-7z"></path></svg>
);

