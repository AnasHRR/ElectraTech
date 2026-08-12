import "./Contact.css";

export default function Contact() {

    return (

        <main className="contact-page">

            {/* HERO */}

            <section className="contact-hero">

                <div className="container">

                    <div className="row align-items-center">

                        <div className="col-lg-6">

                            <span className="hero-subtitle">
                                CONTACTEZ-NOUS
                            </span>

                            <h1>
                                Nous sommes là
                                <br />
                                pour vous aider
                            </h1>

                            <p>
                                Une question ? Un besoin d'information ?
                                Notre équipe est disponible pour vous accompagner.
                            </p>

                        </div>

                        <div className="col-lg-6">

                            <img
                                src="./images/contact-banner.png"
                                className="img-fluid"
                                alt=""
                            />

                        </div>

                    </div>

                </div>

            </section>

            {/* CONTACT */}

            <section className="contact-section container">

                <div className="row">

                    {/* LEFT */}

                    <div className="col-lg-4">

                        <h2>Nos coordonnées</h2>

                        <div className="info-card">

                            <i className="bi bi-telephone-fill"></i>

                            <div>

                                <h5>Téléphone</h5>

                                <span>+212 711 97 97 16</span>

                                <p>Lun - Sam : 09h00 - 20h00</p>

                            </div>

                        </div>

                        <div className="info-card">

                            <i className="bi bi-envelope-fill"></i>

                            <div>

                                <h5>Email</h5>

                                <span>electra1ech@gmail.com</span>

                                <p>Réponse sous 24 heures</p>

                            </div>

                        </div>

                        <div className="info-card">

                            <i className="bi bi-geo-alt-fill"></i>

                            <div>

                                <h5>Adresse</h5>

                                <span>Fès, Maroc</span>

                                <p>Centre-ville</p>

                            </div>

                        </div>

                        <div className="info-card">

                            <i className="bi bi-clock-fill"></i>

                            <div>

                                <h5>Horaires</h5>

                                <span>Lun - Sam</span>

                                <p>09h00 - 20h00</p>

                            </div>

                        </div>

                    </div>

                    {/* RIGHT */}

                    <div className="col-lg-8">

                        <h2>Envoyez-nous un message</h2>

                        <form className="contact-form">

                            <div className="row">

                                <div className="col-md-6">

                                    <input
                                        type="text"
                                        placeholder="Votre nom"
                                    />

                                </div>

                                <div className="col-md-6">

                                    <input
                                        type="email"
                                        placeholder="Votre email"
                                    />

                                </div>

                            </div>

                            <input
                                type="text"
                                placeholder="Sujet"
                            />

                            <textarea
                                rows="6"
                                placeholder="Votre message"
                            ></textarea>

                            <button className="btn btn-danger">
                                <i className="bi bi-send-fill"></i>
                                Envoyer le message
                            </button>

                        </form>

                    </div>

                </div>

            </section>

            {/* MAP */}

            <section className="container map-section">

                <div className="row align-items-center">

                    <div className="col-lg-4">

                        <h2>Visitez notre magasin</h2>

                        <p>

                            Découvrez notre boutique et bénéficiez
                            des meilleurs conseils.

                        </p>

                        <a
                            href="https://maps.google.com"
                            className="btn btn-dark"
                        >

                            <i className="bi bi-geo-alt-fill"></i>

                            Voir sur la carte

                        </a>

                    </div>

                    <div className="col-lg-8">

                        <iframe
                            title="map"
                            src="https://maps.google.com/maps?q=Fes&t=&z=13&ie=UTF8&iwloc=&output=embed"
                            loading="lazy"
                        ></iframe>

                    </div>

                </div>

            </section>

            {/* FEATURES */}

            {/* <section className="features">

                <div className="container">

                    <div className="row text-center">

                        <div className="col-md-3">

                            <i className="bi bi-truck"></i>

                            <h5>Livraison gratuite</h5>

                            <span>À partir de 500 MAD</span>

                        </div>

                        <div className="col-md-3">

                            <i className="bi bi-arrow-repeat"></i>

                            <h5>Retour facile</h5>

                            <span>Retour sous 7 jours</span>

                        </div>

                        <div className="col-md-3">

                            <i className="bi bi-shield-check"></i>

                            <h5>Paiement sécurisé</h5>

                            <span>100% sécurisé</span>

                        </div>

                        <div className="col-md-3">

                            <i className="bi bi-award"></i>

                            <h5>Garantie 1 an</h5>

                            <span>Sur tous nos produits</span>

                        </div>

                    </div>

                </div>

            </section> */}

        </main>

    );

}