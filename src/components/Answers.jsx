import { useEffect, useState } from "react";
import { checkHeading, replaceHeadingStars } from "../helper";
import SyntaxHighlighter from "react-syntax-highlighter";
import {dark} from 'react-syntax-highlighter/dist/esm/styles/prism'
import ReactMarkdown from 'react-markdown'

const Answers = ({ans,totalResult,index,type})=>{

  const [heading,setHeading] = useState(false);
  const [answer,setAnswer] = useState(ans )

  useEffect(()=>{
        if(checkHeading(ans)){
          setHeading(true)
          setAnswer(replaceHeadingStars(ans))
        }
    },[])


    const renderer = {
      code({node,inline,className,children,...props}){
        const match = /language-(\w+)/.exec(className || '')

        return !inline && match?(
          <SyntaxHighlighter 
          {...props}
          children={String(children).replace(/\n$/,'')}
          language={match[1]}
          style={dark}
          PreTag="div"
          />
        ) : (
            
             <code {...props} className={className}>
              {children}
             </code>
        )
      }
    }

  return( 
    <div>

<ReactMarkdown
  components={{
    h1: ({node, ...props}) => (
      <h1 className="text-2xl font-bold text-white mt-2 mb-2" {...props} />
    ),
    h2: ({node, ...props}) => (
      <h2 className="text-xl font-bold text-white mt-2 mb-2" {...props} />
    ),
    h3: ({node, ...props}) => (
      <h3 className="text-lg font-bold text-white mt-1 mb-1" {...props} />
    ),
    p: ({node, ...props}) => (
      <p className="pl-2 text-white mb-1" {...props} />
    ),
    li: ({node, ...props}) => (
      <li className="pl-4 text-white" {...props} />
    )
  }}
>
  {answer}
</ReactMarkdown>
  
    </div>
  )
}
export default Answers;