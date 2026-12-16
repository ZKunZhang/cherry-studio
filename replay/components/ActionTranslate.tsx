import { ResultReadAloudButton } from './ResultReadAloudButton'
import { ResultSaveToNotesButton } from './ResultSaveToNotesButton'
import WindowFooter from './WindowFooter'
const content = (window.sample = Array.from(
  { length: location.search.includes('short') ? 1 : 42 },
  (_, i) => i + 1 + '. The translation is ready to copy.'
).join('\n\n'))
export default function Result() {
  return (
    <>
      <div style={{ whiteSpace: 'pre-wrap', lineHeight: '24px' }}>{content}</div>
      <WindowFooter content={content} onRegenerate={() => {}}>
        <ResultReadAloudButton text={content} sourceEntityId="1" />
        <ResultSaveToNotesButton selectedText="test" resultText={content} />
      </WindowFooter>
    </>
  )
}
