class DiagramsController < ApplicationController
  before_action :require_admin
  before_action :set_diagram, only: [:show, :edit, :update, :destroy]
  
  def index
    @diagrams = current_user.diagrams.order(created_at: :desc)
  end

  def show
  end

  def new
    @diagram = current_user.diagrams.build
  end

  def create
    @diagram = current_user.diagrams.build(diagram_params)
    
    if @diagram.save
      flash[:notice] = "Diagram created successfully"
      redirect_to @diagram
    else
      render :new, status: :unprocessable_entity
    end
  end

  def edit
  end

  def update
    if @diagram.update(diagram_params)
      flash[:notice] = "Diagram updated successfully"
      redirect_to @diagram
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    @diagram.destroy
    flash[:notice] = "Diagram deleted successfully"
    redirect_to diagrams_path
  end
  
  private
  
  def set_diagram
    @diagram = current_user.diagrams.find(params[:id])
  end
  
  def diagram_params
    params.require(:diagram).permit(:title, :data)
  end
end
