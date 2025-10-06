import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Agents.css';

const CTAgents = () => {
  const [agents, setAgents] = useState([]);
  const [visibleAgents, setVisibleAgents] = useState(10);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAgents = async () => {
      setLoading(true);
      const response = await axios.get('https://bymykel.github.io/CSGO-API/api/en/agents.json');
      const filteredAgents = response.data.filter(agent => agent.team.id === 'counter-terrorists');
      setAgents(filteredAgents);
      setLoading(false);
    };

    fetchAgents();
  }, []);

  const loadMore = () => {
    setVisibleAgents(prevVisibleAgents => Math.min(prevVisibleAgents + 10, agents.length));
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="app">
      <nav className="navbar">
        <Link to="/" className="navbar-brand">Agents</Link>
        <Link to="/t-agents" className="navbar-brand">T-Agents</Link>
        <Link to="/ct-agents" className="navbar-brand">CT-Agents</Link>
      </nav>
      <div className="content">
        <div className="card-container">
          {agents.slice(0, visibleAgents).map(agent => (
            <div className="card" key={agent.id}>
              <img src={agent.image} alt={agent.name} className="card-image" />
              <div className="card-body">
                <h3 className="card-title">{agent.name}</h3>
                <p className="card-description">{agent.description}</p>
              </div>
            </div>
          ))}
        </div>
        {visibleAgents < agents.length && !loading && <button onClick={loadMore} className="load-more-button">Load More</button>}
        {visibleAgents >= agents.length && <button onClick={scrollToTop} className="scroll-to-top-button">Scroll to Top</button>}
      </div>
    </div>
  );
};

export default CTAgents;