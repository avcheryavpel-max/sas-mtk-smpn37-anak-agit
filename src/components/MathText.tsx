import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { kind: 'text'; value: string }
  | { kind: 'inline'; value: string }
  | { kind: 'display'; value: string };

function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      segments.push({ kind: 'display', value: raw.slice(2, -2).trim() });
    } else {
      segments.push({ kind: 'inline', value: raw.slice(1, -1).trim() });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ kind: 'text', value: input.slice(lastIndex) });
  }

  return segments;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const lines = text.split('\n');

  return (
    <span className={className}>
      {lines.map((line, lineIdx) => {
        const segments = parseMathSegments(line);
        return (
          <React.Fragment key={lineIdx}>
            {segments.map((seg, segIdx) => {
              if (seg.kind === 'text') {
                return <React.Fragment key={segIdx}>{seg.value}</React.Fragment>;
              }
              const html = katex.renderToString(seg.value, {
                throwOnError: false,
                displayMode: seg.kind === 'display',
              });
              if (seg.kind === 'display') {
                return (
                  <span
                    key={segIdx}
                    className="block my-1.5 overflow-x-auto"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              }
              return (
                <span
                  key={segIdx}
                  className="inline-block align-baseline"
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              );
            })}
            {lineIdx < lines.length - 1 && <br />}
          </React.Fragment>
        );
      })}
    </span>
  );
};
