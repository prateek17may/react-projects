import React,{useState} from 'react';
import './Document.css';

const Document = () => {
    const [text, setText] = useState('');
    const [document, setDocument] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        if(!loading){
            setLoading(true);
            e.preventDefault()
            insertTextInDocument();
            setText('')
        }
    }
    const insertTextInDocument = () =>{
        const newDoc = `<span class='paragraph-heighlight-class'>${text}</span>`
        setDocument((prevDoc) => prevDoc + newDoc);
        removeHighlightAfterTime()
    }

    const removeHighlightAfterTime = () =>{
         setTimeout(() =>{
            setDocument((doc) =>{
                const docWithoutHighlight = doc.replace(`class-'paragraph-highlight-class',''`);
                setLoading(false)
                return docWithoutHighlight
            });
         },2000)
    }
    return (
        <div>
            <div className='body-container'>
                <form onSubmit={handleSubmit}>
                    <textarea onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSubmit(e)
                        }
                    }}
                        className='textarea'
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder='Enter your text here...'
                        rows={5}>
                    </textarea>
                </form>
                <div className='document-container'>
                    <p className='para'>Document</p>
                    {document ? (
                        <div className='document-body'
                            dangerouslySetInnerHTML={{ __html: document }}>
                        </div>) : (
                        <div className='document-body'
                            style={{ textAlign: "center", color: "#52525240" }}>
                            Added content will show here
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Document