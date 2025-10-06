class Rack::Attack
  # Enable rack-attack
  Rack::Attack.enabled = Rails.env.production?
  
  # Configure Redis for rate limiting
  if Rails.env.production?
    Rack::Attack.cache.store = ActiveSupport::Cache::RedisCacheStore.new(
      url: ENV.fetch('REDIS_URL', 'redis://localhost:6379/1')
    )
  end

  # Throttle login attempts
  throttle('login/email', limit: 5, period: 20.minutes) do |req|
    if req.path == '/login' && req.post?
      req.params['email']&.downcase
    end
  end

  # Throttle signup attempts
  throttle('signup/ip', limit: 5, period: 20.minutes) do |req|
    if req.path == '/signup' && req.post?
      req.ip
    end
  end

  # Throttle general requests by IP
  throttle('req/ip', limit: 300, period: 5.minutes) do |req|
    req.ip unless req.path.start_with?('/assets')
  end

  # Block suspicious requests
  blocklist('block suspicious requests') do |req|
    # Block requests with suspicious user agents
    suspicious_uas = ['curl', 'wget', 'python-requests', 'bot', 'spider', 'crawler']
    req.user_agent.present? && suspicious_uas.any? { |ua| req.user_agent.downcase.include?(ua) }
  end

  # Custom response for throttled requests
  self.throttled_responder = lambda do |env|
    match_data = env['rack.attack.match_data']
    now = match_data[:epoch_time]
    period = match_data[:period]
    limit = match_data[:limit]
    count = match_data[:count]
    retry_after = (period - (now % period)).to_i

    [
      429,
      {
        'Content-Type' => 'application/json',
        'Retry-After' => retry_after.to_s,
        'X-RateLimit-Limit' => limit.to_s,
        'X-RateLimit-Remaining' => [0, limit - count].max.to_s,
        'X-RateLimit-Reset' => (now + retry_after).to_s
      },
      [{ error: 'Too Many Requests', retry_after: retry_after }.to_json]
    ]
  end

  # Custom response for blocklisted requests
  self.blocklisted_responder = lambda do |env|
    [
      403,
      { 'Content-Type' => 'application/json' },
      [{ error: 'Forbidden' }.to_json]
    ]
  end
end