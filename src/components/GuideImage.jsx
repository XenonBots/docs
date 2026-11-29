import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Translate from '@docusaurus/Translate';

export default function GuideImage({ name, source, alt, children }) {
  const { i18n } = useDocusaurusContext();
  const imageUrl = useBaseUrl(source ?? `/img/guides/${name}-${i18n.currentLocale}.jpg`);
  return (
    <figure className="guide-image">
      <a href={imageUrl} target="_blank" rel="noopener noreferrer">
        <img src={imageUrl} loading="lazy" decoding="async" alt={alt} />
        <span className="guide-image-zoom">
          <Translate id="guide.image.zoom">Open full-size image</Translate>
        </span>
      </a>
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}
