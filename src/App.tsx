import { useCallback } from 'react';
import MyEditor from './MyEditor';

function App() {
  const content = `<div style="text-align:center"><strong><span style="font-size:18px">お客様のメールアドレス<br />カート情報を送信いたします</span></strong></div><br /><span style="font-size:14px">この後、ご検討商品のカート情報をお送りいたしますのでご確認ください。<br />※送信には数分かかる場合があります。</span>`;

  const handleChange = useCallback((e) => {
    console.log(e);
  }, []);

  return (
    <>
      <MyEditor value={content} onChange={handleChange} />
    </>
  );
}

export default App;
