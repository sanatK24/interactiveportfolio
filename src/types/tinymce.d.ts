declare module '@tinymce/tinymce-react' {
  import * as React from 'react';

  export interface EditorProps {
    apiKey?: string;
    init?: Record<string, any>;
    value?: string;
    onEditorChange?: (content: string, editor?: any) => void;
  }

  export class Editor extends React.Component<EditorProps, any> {}

  export default Editor;
}
