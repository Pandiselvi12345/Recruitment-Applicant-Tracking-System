import React from 'react'
import { Link } from 'react-router-dom'
import {
  Briefcase,
  Users,
  FileText,
  CalendarDays,
  BarChart3,
  ShieldCheck,
  ArrowRight,
  CheckCircle2
} from 'lucide-react'

import './HomePage.css'

export default function HomePage() {
  return (
    <div className="ats-home">

      {/* NAVBAR */}
      <header className="ats-navbar">
        <div className="ats-brand">
          <div className="ats-brand-icon">🎯</div>

          <div>
            <h2>ATS Recruit</h2>
            <span>Applicant Tracking System</span>
          </div>
        </div>

        <nav className="ats-nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>

          <Link to="/login" className="nav-login">
            Login
          </Link>

          <Link to="/register" className="nav-register">
            Get Started
          </Link>
        </nav>
      </header>

      {/* HERO */}
      <section className="ats-hero">

        <div className="hero-left">

          <div className="hero-badge">
            <CheckCircle2 size={16} />
            Smart & Secure Recruitment Platform
          </div>

          <h1>
            Hire Better.
            <br />
            <span>Build Stronger Teams.</span>
          </h1>

          <p>
            A centralized Recruitment and Applicant Tracking System
            designed to simplify hiring, manage candidates and improve
            the complete recruitment workflow.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="hero-primary">
              Explore Dashboard
              <ArrowRight size={18} />
            </Link>

            <Link to="/register" className="hero-secondary">
              Create Account
            </Link>
          </div>

          <div className="hero-points">
            <div>
              <CheckCircle2 size={17} />
              Candidate Tracking
            </div>

            <div>
              <CheckCircle2 size={17} />
              Interview Management
            </div>

            <div>
              <CheckCircle2 size={17} />
              Secure Access
            </div>
          </div>

        </div>

        {/* DASHBOARD PREVIEW */}
        <div className="dashboard-preview">

          <div className="preview-top">
            <div>
              <span>Recruitment Overview</span>
              <h3>Dashboard</h3>
            </div>

            <div className="active-status">
              <span></span>
              Active
            </div>
          </div>

          <div className="preview-grid">

            <div className="preview-stat">
              <div className="preview-stat-icon">
                <Briefcase size={21} />
              </div>

              <div>
                <small>Requisitions</small>
                <strong>24</strong>
              </div>
            </div>

            <div className="preview-stat">
              <div className="preview-stat-icon">
                <Users size={21} />
              </div>

              <div>
                <small>Candidates</small>
                <strong>186</strong>
              </div>
            </div>

            <div className="preview-stat">
              <div className="preview-stat-icon">
                <FileText size={21} />
              </div>

              <div>
                <small>Applications</small>
                <strong>324</strong>
              </div>
            </div>

            <div className="preview-stat">
              <div className="preview-stat-icon">
                <CalendarDays size={21} />
              </div>

              <div>
                <small>Interviews</small>
                <strong>48</strong>
              </div>
            </div>

          </div>

          <div className="chart-box">

            <div className="chart-heading">
              <div>
                <small>Hiring Activity</small>
                <h4>Recruitment Progress</h4>
              </div>

              <BarChart3 size={22} />
            </div>

            <div className="fake-chart">
              <div className="chart-line line-one"></div>
              <div className="chart-line line-two"></div>
              <div className="chart-line line-three"></div>
              <div className="chart-line line-four"></div>
              <div className="chart-line line-five"></div>
            </div>

            <div className="chart-bottom">
              <span>Applications</span>
              <strong>78%</strong>
            </div>

          </div>

        </div>

      </section>

      {/* STATISTICS */}
      <section className="ats-stats">

        <div className="stat-item">
          <strong>24+</strong>
          <span>Active Jobs</span>
        </div>

        <div className="stat-item">
          <strong>180+</strong>
          <span>Candidates</span>
        </div>

        <div className="stat-item">
          <strong>300+</strong>
          <span>Applications</span>
        </div>

        <div className="stat-item">
          <strong>40+</strong>
          <span>Interviews</span>
        </div>

      </section>

      {/* FEATURES */}
      <section className="ats-features" id="features">

        <div className="section-title">
          <span>CORE FEATURES</span>
          <h2>Everything you need for modern recruitment</h2>

          <p>
            Manage the complete recruitment lifecycle from one
            centralized platform.
          </p>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">
              <Briefcase size={25} />
            </div>

            <h3>Job Requisitions</h3>

            <p>
              Create, manage and monitor job requisitions with
              complete hiring information.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Users size={25} />
            </div>

            <h3>Candidate Management</h3>

            <p>
              Maintain candidate profiles, skills, resumes and
              recruitment status efficiently.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FileText size={25} />
            </div>

            <h3>Application Tracking</h3>

            <p>
              Track applications and monitor candidates across
              different recruitment stages.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <CalendarDays size={25} />
            </div>

            <h3>Interview Management</h3>

            <p>
              Schedule interviews and manage interview information
              from a single platform.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <BarChart3 size={25} />
            </div>

            <h3>Analytics & Reports</h3>

            <p>
              Analyse recruitment activities and monitor important
              hiring trends through reports.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <ShieldCheck size={25} />
            </div>

            <h3>Secure Access</h3>

            <p>
              JWT authentication and role-based access protect
              recruitment information.
            </p>
          </div>

        </div>

      </section>

      {/* ABOUT */}
      <section className="ats-about" id="about">

        <div className="about-content">

          <span>ABOUT ATS RECRUIT</span>

          <h2>
            One platform for the
            <br />
            complete hiring journey.
          </h2>

          <p>
            ATS Recruit connects recruiters, HR teams, hiring managers,
            interviewers and candidates through one organized recruitment
            platform.
          </p>

          <div className="about-points">

            <div>
              <CheckCircle2 size={18} />
              Centralized recruitment management
            </div>

            <div>
              <CheckCircle2 size={18} />
              Role-based access control
            </div>

            <div>
              <CheckCircle2 size={18} />
              Faster candidate tracking
            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="ats-cta">

        <div>
          <span>READY TO GET STARTED?</span>

          <h2>
            Make recruitment simple,
            <br />
            organized and efficient.
          </h2>

          <p>
            Start managing your recruitment process with ATS Recruit.
          </p>
        </div>

        <Link to="/register" className="cta-button">
          Get Started
          <ArrowRight size={18} />
        </Link>

      </section>

      {/* FOOTER */}
      <footer className="ats-footer">
        <div>
          <strong>🎯 ATS Recruit</strong>
          <span>Recruitment and Applicant Tracking System</span>
        </div>

        <p>
          © 2026 ATS Recruit. All rights reserved.
        </p>
      </footer>

    </div>
  )
}