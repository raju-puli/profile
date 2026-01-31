import SyntaxHighlighter from "react-syntax-highlighter";
import { a11yLight } from "react-syntax-highlighter/dist/cjs/styles/hljs";

import "./CodeBlock.css";

type ICodeBlock = {
    code: string;
    language: string;
}

const CodeBlock = (props: ICodeBlock) => {
    const { code, language } = props;
    return (
        <div className="code_block">
            <div className="flex__conter dot__container">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
            </div>
            <SyntaxHighlighter language={language} style={a11yLight}
                customStyle={{
                    background: "rgba(var(--bg-base-rbg),0.6)",
                    color: "var(--color-primary-light)",
                    padding: "20px"
                }} wrapLongLines={true} >
                {code}
            </SyntaxHighlighter>
        </div>
    )
}
export default CodeBlock;