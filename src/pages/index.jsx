import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  ArrowRight, ArrowUpRight, Bot, Crown, LifeBuoy, MessagesSquare, Search, Shield, Ticket, Trophy,
} from 'lucide-react';
import styles from './index.module.css';

const guides = [
  {
    title: 'Getting started',
    description: 'Add XenonBots, choose your server, and set up permissions.',
    path: '/setup/',
    icon: Bot,
  },
  {
    title: 'Welcome & Goodbye',
    description: 'Greet new members and send farewell messages in Discord.',
    path: '/welcome-goodbye/',
    icon: MessagesSquare,
  },
  {
    title: 'Ticketing',
    description: 'Publish a support panel and give staff access to tickets.',
    path: '/tickets/',
    icon: Ticket,
  },
  {
    title: 'Moderation & safety',
    description: 'Configure AutoMod and Anti-Nuke for your community.',
    path: '/automod-antinuke/',
    icon: Shield,
  },
  {
    title: 'Levels & giveaways',
    description: 'Reward active members and run community giveaways.',
    path: '/levels-giveaways/',
    icon: Trophy,
  },
  {
    title: 'Premium & billing',
    description: 'Manage your server’s plan, payments, and renewal.',
    path: '/premium/',
    icon: Crown,
  },
];

function focusSearch() {
  document.querySelector('.navbar__search-input')?.focus();
}

export default function DocumentationHome() {
  const mascot = useBaseUrl('/img/mascot.png');

  return (
    <Layout
      title="Documentation"
      description="Learn how to set up XenonBots, configure your Discord server, and manage its features."
    >
      <main className={styles.page}>
        <section className={styles.hero} aria-labelledby="docs-title">
          <div className={styles.heroCopy}>
            <h1 id="docs-title">
              XenonBots <span>Documentation</span>
            </h1>
            <p>Set up moderation, tickets, and automation for your Discord server.</p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryAction} to="/setup/">
                Get started <ArrowRight aria-hidden="true" size={18} />
              </Link>
              <button className={styles.secondaryAction} type="button" onClick={focusSearch}>
                <Search aria-hidden="true" size={18} /> Search guides
              </button>
            </div>
          </div>
          <div className={styles.heroVisual} aria-hidden="true">
            <div className={styles.heroGrid} />
            <div className={styles.ringOuter} />
            <div className={styles.ringInner} />
            <img src={mascot} width="384" height="384" alt="" fetchPriority="high" />
          </div>
        </section>

        <section className={styles.guideSection} aria-labelledby="guide-title">
          <div className={styles.sectionHeader}>
            <h2 id="guide-title">Browse by feature</h2>
            <Link to="/changelog/" className={styles.sectionLink}>
              What’s new <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>

          <ul className={styles.guideGrid}>
            {guides.map(({ title, description, path, icon: Icon }) => (
              <li key={path}>
                <Link className={styles.guideCard} to={path}>
                  <span className={styles.cardHeader}>
                    <span className={styles.cardIcon}>
                      <Icon aria-hidden="true" size={22} strokeWidth={1.65} />
                    </span>
                    <ArrowRight aria-hidden="true" className={styles.cardArrow} size={18} />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.help} aria-labelledby="help-title">
          <div className={styles.helpCopy}>
            <span className={styles.cardIcon}>
              <LifeBuoy aria-hidden="true" size={22} strokeWidth={1.65} />
            </span>
            <div>
              <h2 id="help-title">Need help?</h2>
              <p>Troubleshoot a setup issue or reach the XenonBots team.</p>
            </div>
          </div>
          <div className={styles.helpActions}>
            <Link to="/troubleshooting/" className={styles.sectionLink}>Troubleshooting</Link>
            <a className={styles.secondaryAction} href="https://discord.gg/hp74f9JFA4">
              Discord support <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
