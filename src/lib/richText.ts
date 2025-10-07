// Utility function to render Strapi rich text content
export const renderRichText = (content: any): string => {
  if (typeof content === 'string') {
    return content;
  }
  
  if (Array.isArray(content)) {
    return content.map(item => {
      if (typeof item === 'string') {
        return item;
      }
      
      if (item?.children && Array.isArray(item.children)) {
        return item.children.map((child: any) => {
          if (typeof child === 'string') {
            return child;
          }
          return child?.text || '';
        }).join('');
      }
      
      return item?.text || '';
    }).join(' ');
  }
  
  if (content?.children && Array.isArray(content.children)) {
    return content.children.map((child: any) => {
      if (typeof child === 'string') {
        return child;
      }
      return child?.text || '';
    }).join('');
  }
  
  return '';
};

// Utility function to safely render rich text content
export const safeRenderRichText = (content: any, fallback: string = ''): string => {
  return renderRichText(content) || fallback;
};
