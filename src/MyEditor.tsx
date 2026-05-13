import { useRef } from 'react';
import { Editor } from '@tinymce/tinymce-react';

const MyEditor = ({ value, onChange }) => {
  const editorRef = useRef(null);

  return (
    <Editor
      // 指向 public 目录下的核心文件
      tinymceScriptSrc="/libs/tinymce/tinymce.min.js"
      onInit={(evt, editor) => (editorRef.current = editor)}
      value={value}
      onEditorChange={(newValue) => onChange(newValue)}
      init={{
        height: 400,
        language: 'zh_CN', // 如果需要中文，需在 langs 文件夹放入中文语言包
        menubar: false,
        // 载入插件：包含文字对齐、字号、颜色等
        plugins: [
          'advlist',
          'autolink',
          'lists',
          'link',
          'image',
          'charmap',
          'preview',
          'anchor',
          'searchreplace',
          'visualblocks',
          'code',
          'fullscreen',
          'insertdatetime',
          'media',
          'table',
          'code',
          'help',
          'wordcount',
        ],
        // 定义工具栏：添加你需要的特定功能
        toolbar:
          'undo redo | blocks | ' +
          'bold italic underline forecolor | alignleft aligncenter ' +
          'alignright alignjustify | fontsize | help',

        // --- 核心兼容性配置 (针对 CKEditor 4 迁移) ---
        forced_root_block: false, // 不强制包裹 <p>
        convert_newlines_to_brs: true, // 回车转 <br />
        verify_html: false, // 允许更宽松的 HTML 结构
        valid_elements: '*[*]', // 允许所有标签和属性
        inline_styles: true, // 允许内联样式

        content_style:
          'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
      }}
    />
  );
};

export default MyEditor;
