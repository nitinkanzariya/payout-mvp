import React from "react";

interface PageHeaderProps {
  title: string;
  children?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, children }) => {
  return (
    <div className="page-header">
      <h1>{title}</h1>
      {children}
    </div>
  );
};

export default PageHeader;
