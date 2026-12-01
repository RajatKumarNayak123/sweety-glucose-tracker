--
-- PostgreSQL database dump
--

\restrict xXGrmipfirObYXXLxmBgSPWlqtdGPjCx5M6j9MikGgVKuh882jgQo3n9rsqFlLG

-- Dumped from database version 18.7
-- Dumped by pg_dump version 18.7

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: glucose_readings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.glucose_readings (
    id integer NOT NULL,
    user_id integer NOT NULL,
    reading_date date NOT NULL,
    time_slot character varying(30) NOT NULL,
    glucose_value integer NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT glucose_readings_glucose_value_check CHECK (((glucose_value >= 40) AND (glucose_value <= 600))),
    CONSTRAINT valid_time_slot CHECK (((time_slot)::text = ANY ((ARRAY['Morning'::character varying, 'After breakfast'::character varying, 'After lunch'::character varying, 'After dinner'::character varying])::text[])))
);


--
-- Name: glucose_readings_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.glucose_readings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: glucose_readings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.glucose_readings_id_seq OWNED BY public.glucose_readings.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.users (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    email character varying(255) NOT NULL,
    password_hash character varying(255) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: glucose_readings id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.glucose_readings ALTER COLUMN id SET DEFAULT nextval('public.glucose_readings_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Name: glucose_readings glucose_readings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.glucose_readings
    ADD CONSTRAINT glucose_readings_pkey PRIMARY KEY (id);


--
-- Name: glucose_readings unique_user_date_slot; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.glucose_readings
    ADD CONSTRAINT unique_user_date_slot UNIQUE (user_id, reading_date, time_slot);


--
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: glucose_readings glucose_readings_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.glucose_readings
    ADD CONSTRAINT glucose_readings_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict xXGrmipfirObYXXLxmBgSPWlqtdGPjCx5M6j9MikGgVKuh882jgQo3n9rsqFlLG
