--
-- PostgreSQL database dump
--

\restrict B5xq2bxUihrdsg6ihFiq91kTmKQuH0BUKU7dmqt3STtrhcM35VEaz2Rn4aQiUEl

-- Dumped from database version 16.10 (Ubuntu 16.10-0ubuntu0.24.04.1)
-- Dumped by pg_dump version 16.10 (Ubuntu 16.10-0ubuntu0.24.04.1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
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
-- Name: genres; Type: TABLE; Schema: public; Owner: pawel
--

CREATE TABLE public.genres (
    id integer NOT NULL,
    name character varying(255)
);


ALTER TABLE public.genres OWNER TO pawel;

--
-- Name: genres_id_seq; Type: SEQUENCE; Schema: public; Owner: pawel
--

ALTER TABLE public.genres ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.genres_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: hasgenre; Type: TABLE; Schema: public; Owner: pawel
--

CREATE TABLE public.hasgenre (
    movieid integer,
    genreid integer
);


ALTER TABLE public.hasgenre OWNER TO pawel;

--
-- Name: movies; Type: TABLE; Schema: public; Owner: pawel
--

CREATE TABLE public.movies (
    id integer NOT NULL,
    title character varying(255),
    releaseyear integer
);


ALTER TABLE public.movies OWNER TO pawel;

--
-- Name: movies_id_seq; Type: SEQUENCE; Schema: public; Owner: pawel
--

ALTER TABLE public.movies ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.movies_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Data for Name: genres; Type: TABLE DATA; Schema: public; Owner: pawel
--

COPY public.genres (id, name) FROM stdin;
23	Fantasy
24	Adventure
22	Sci-Fi
25	Action
\.


--
-- Data for Name: hasgenre; Type: TABLE DATA; Schema: public; Owner: pawel
--

COPY public.hasgenre (movieid, genreid) FROM stdin;
28	23
28	24
30	23
29	23
29	24
29	22
29	25
38	23
38	24
\.


--
-- Data for Name: movies; Type: TABLE DATA; Schema: public; Owner: pawel
--

COPY public.movies (id, title, releaseyear) FROM stdin;
30	Harry Potter and the Order of the Phoenix	2007
28	Lord of the Rings: The Return of the King	2005
29	Star Wars: Revenge of the Sith	2005
38	afsadfsd	2005
\.


--
-- Name: genres_id_seq; Type: SEQUENCE SET; Schema: public; Owner: pawel
--

SELECT pg_catalog.setval('public.genres_id_seq', 26, true);


--
-- Name: movies_id_seq; Type: SEQUENCE SET; Schema: public; Owner: pawel
--

SELECT pg_catalog.setval('public.movies_id_seq', 39, true);


--
-- Name: genres genres_pkey; Type: CONSTRAINT; Schema: public; Owner: pawel
--

ALTER TABLE ONLY public.genres
    ADD CONSTRAINT genres_pkey PRIMARY KEY (id);


--
-- Name: movies movies_pkey; Type: CONSTRAINT; Schema: public; Owner: pawel
--

ALTER TABLE ONLY public.movies
    ADD CONSTRAINT movies_pkey PRIMARY KEY (id);


--
-- Name: hasgenre hasgenre_genreid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: pawel
--

ALTER TABLE ONLY public.hasgenre
    ADD CONSTRAINT hasgenre_genreid_fkey FOREIGN KEY (genreid) REFERENCES public.genres(id);


--
-- Name: hasgenre hasgenre_movieid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: pawel
--

ALTER TABLE ONLY public.hasgenre
    ADD CONSTRAINT hasgenre_movieid_fkey FOREIGN KEY (movieid) REFERENCES public.movies(id);


--
-- PostgreSQL database dump complete
--

\unrestrict B5xq2bxUihrdsg6ihFiq91kTmKQuH0BUKU7dmqt3STtrhcM35VEaz2Rn4aQiUEl

