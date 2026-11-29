import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { translate } from '@docusaurus/Translate';
import {
  ArrowRight, ArrowUpRight, Braces, Bot, CircleHelp, Crown, LifeBuoy, MessagesSquare, Search, Shield, Terminal, Ticket, Trophy,
} from 'lucide-react';
import styles from './index.module.css';

const guides = [
  {
    title: translate({ id: 'home.guide.setup.title', message: 'Getting started' }),
    description: translate({ id: 'home.guide.setup.description', message: 'Add XenonBots, choose your server, and set up permissions.' }),
    path: '/setup/',
    icon: Bot,
  },
  {
    title: translate({ id: 'home.guide.welcome.title', message: 'Welcome & Goodbye' }),
    description: translate({ id: 'home.guide.welcome.description', message: 'Greet new members and send farewell messages in Discord.' }),
    path: '/welcome-goodbye/',
    icon: MessagesSquare,
  },
  {
    title: translate({ id: 'home.guide.tickets.title', message: 'Ticketing' }),
    description: translate({ id: 'home.guide.tickets.description', message: 'Publish a support panel and give staff access to tickets.' }),
    path: '/tickets/',
    icon: Ticket,
  },
  {
    title: translate({ id: 'home.guide.moderation.title', message: 'Moderation & safety' }),
    description: translate({ id: 'home.guide.moderation.description', message: 'Configure AutoMod and Anti-Nuke for your community.' }),
    path: '/automod-antinuke/',
    icon: Shield,
  },
  {
    title: translate({ id: 'home.guide.levels.title', message: 'Levels & giveaways' }),
    description: translate({ id: 'home.guide.levels.description', message: 'Reward active members and run community giveaways.' }),
    path: '/levels-giveaways/',
    icon: Trophy,
  },
  {
    title: translate({ id: 'home.guide.premium.title', message: 'Premium & billing' }),
    description: translate({ id: 'home.guide.premium.description', message: 'Manage your server’s plan, payments, and renewal.' }),
    path: '/premium/',
    icon: Crown,
  },
  {
    title: translate({ id: 'home.guide.commands.title', message: 'Command reference' }),
    description: translate({ id: 'home.guide.commands.description', message: 'Find slash commands, required options, and examples.' }),
    path: '/commands/',
    icon: Terminal,
  },
  {
    title: translate({ id: 'home.guide.variables.title', message: 'Message variables' }),
    description: translate({ id: 'home.guide.variables.description', message: 'Copy variables for welcomes, tickets, alerts, and more.' }),
    path: '/message-variables/',
    icon: Braces,
  },
  {
    title: translate({ id: 'home.guide.faq.title', message: 'Frequently asked questions' }),
    description: translate({ id: 'home.guide.faq.description', message: 'Find answers about setup, multiple servers, and billing.' }),
    path: '/faq/',
    icon: CircleHelp,
  },
];

function focusSearch() {
  document.querySelector('.navbar__search-input')?.focus();
}

export default function DocumentationHome() {
  const mascot = useBaseUrl('/img/mascot.png');

  return (
    <Layout
      title={translate({ id: 'home.title', message: 'Documentation' })}
      description={translate({ id: 'home.description', message: 'Learn how to set up XenonBots, configure your Discord server, and manage its features.' })}
    >
      <main className={styles.page}>
        <section className={styles.hero} aria-labelledby="docs-title">
          <div className={styles.heroCopy}>
            <h1 id="docs-title">
              {translate({ id: 'home.hero.lead', message: 'XenonBots' })}{' '}
              <span>{translate({ id: 'home.hero.accent', message: 'Documentation' })}</span>
            </h1>
            <p>{translate({ id: 'home.hero.summary', message: 'Set up moderation, tickets, and automation for your Discord server.' })}</p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryAction} to="/setup/">
                {translate({ id: 'home.hero.start', message: 'Get started' })} <ArrowRight aria-hidden="true" size={18} />
              </Link>
              <button className={styles.secondaryAction} type="button" onClick={focusSearch}>
                <Search aria-hidden="true" size={18} /> {translate({ id: 'home.hero.search', message: 'Search guides' })}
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
            <h2 id="guide-title">{translate({ id: 'home.browse', message: 'Browse by feature' })}</h2>
            <Link to="/changelog/" className={styles.sectionLink}>
              {translate({ id: 'home.whatsNew', message: 'What’s new' })} <ArrowRight aria-hidden="true" size={16} />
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
              <h2 id="help-title">{translate({ id: 'home.help.title', message: 'Need help?' })}</h2>
              <p>{translate({ id: 'home.help.summary', message: 'Troubleshoot a setup issue or reach the XenonBots team.' })}</p>
            </div>
          </div>
          <div className={styles.helpActions}>
            <Link to="/troubleshooting/" className={styles.sectionLink}>{translate({ id: 'home.help.troubleshooting', message: 'Troubleshooting' })}</Link>
            <a className={styles.secondaryAction} href="https://discord.gg/hp74f9JFA4">
              {translate({ id: 'home.help.discord', message: 'Discord support' })} <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
