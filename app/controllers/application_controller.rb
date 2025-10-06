class ApplicationController < ActionController::Base
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern
  
  protect_from_forgery with: :exception
  
  before_action :current_user
  
  private
  
  def current_user
    @current_user ||= User.find(session[:user_id]) if session[:user_id]
  end
  
  helper_method :current_user
  
  def logged_in?
    !!current_user
  end
  
  helper_method :logged_in?
  
  def require_user
    if !logged_in?
      flash[:alert] = "You must be logged in to access this page"
      redirect_to login_path
      return
    end
  end
  
  def require_admin
    require_user
    return if !current_user # Already redirected in require_user
    
    if !current_user.admin?
      flash[:alert] = "You must be an admin to access this page"
      redirect_to dashboard_path
      return
    end
  end
end
