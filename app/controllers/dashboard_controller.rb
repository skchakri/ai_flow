class DashboardController < ApplicationController
  before_action :require_user
  
  def index
    if current_user.admin?
      @diagrams = current_user.diagrams.order(created_at: :desc).limit(5)
    else
      redirect_to root_path
    end
  end
end
