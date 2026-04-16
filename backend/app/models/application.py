from sqlalchemy import Column, Integer, String, Text, Date, DateTime, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base

class Company(Base):
    __tablename__ = 'companies'

    id         = Column(Integer, primary_key=True, index=True)
    user_id    = Column(Integer, ForeignKey('users.id'), nullable=False)
    name       = Column(String, nullable=False)
    website    = Column(String, nullable=True)
    industry   = Column(String, nullable=True)
    notes      = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    applications = relationship('Application', back_populates='company')


class Application(Base):
    __tablename__ = 'applications'

    id           = Column(Integer, primary_key=True, index=True)
    user_id      = Column(Integer, ForeignKey('users.id'), nullable=False)
    company_id   = Column(Integer, ForeignKey('companies.id'), nullable=False)
    role_title   = Column(String, nullable=False)
    status       = Column(String, default='applied')
    applied_date = Column(Date, nullable=True)
    job_url      = Column(String, nullable=True)
    salary_min   = Column(Integer, nullable=True)
    salary_max   = Column(Integer, nullable=True)
    notes        = Column(Text, nullable=True)
    created_at   = Column(DateTime(timezone=True), server_default=func.now())
    updated_at   = Column(DateTime(timezone=True), onupdate=func.now())

    company  = relationship('Company', back_populates='applications')
    contacts = relationship('Contact', back_populates='application')
    tasks    = relationship('Task', back_populates='application')


class Contact(Base):
    __tablename__ = 'contacts'

    id             = Column(Integer, primary_key=True, index=True)
    user_id        = Column(Integer, ForeignKey('users.id'), nullable=False)
    application_id = Column(Integer, ForeignKey('applications.id'), nullable=False)
    name           = Column(String, nullable=False)
    title          = Column(String, nullable=True)
    email          = Column(String, nullable=True)
    linkedin_url   = Column(String, nullable=True)
    notes          = Column(Text, nullable=True)
    created_at     = Column(DateTime(timezone=True), server_default=func.now())

    application = relationship('Application', back_populates='contacts')


class Task(Base):
    __tablename__ = 'tasks'

    id             = Column(Integer, primary_key=True, index=True)
    user_id        = Column(Integer, ForeignKey('users.id'), nullable=False)
    application_id = Column(Integer, ForeignKey('applications.id'), nullable=False)
    title          = Column(String, nullable=False)
    due_date       = Column(Date, nullable=True)
    is_complete    = Column(Boolean, default=False)
    created_at     = Column(DateTime(timezone=True), server_default=func.now())

    application = relationship('Application', back_populates='tasks')