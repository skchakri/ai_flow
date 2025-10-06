import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["container", "data"]
  static values = { data: String }

  connect() {
    console.log("Drawflow controller connected")
    console.log("Drawflow available:", typeof window.Drawflow !== 'undefined')
    console.log("Container target:", this.containerTarget)
    console.log("Data value:", this.dataValue)
    
    // Wait a moment for Drawflow to load
    setTimeout(() => {
      this.initializeDrawflow()
    }, 100)
  }
  
  initializeDrawflow() {
    try {
      if (typeof window.Drawflow === 'undefined') {
        console.error("Drawflow not loaded")
        return
      }
      
      this.editor = new window.Drawflow(this.containerTarget)
      this.editor.reroute = true
      this.editor.reroute_fix_curvature = true
      this.editor.force_first_input = false
      this.editor.line_path = 5
      
      this.editor.start()
      console.log("Drawflow editor started successfully")
      
      // Load existing data if present
      if (this.dataValue && this.dataValue !== "") {
        try {
          const data = JSON.parse(this.dataValue)
          this.editor.import(data)
          console.log("Imported existing diagram data")
        } catch (e) {
          console.error("Error parsing diagram data:", e)
        }
      } else {
        this.addInitialNodes()
      }
      
      // Listen for changes to save automatically
      this.editor.on('nodeCreated', () => this.saveData())
      this.editor.on('nodeRemoved', () => this.saveData())
      this.editor.on('connectionCreated', () => this.saveData())
      this.editor.on('connectionRemoved', () => this.saveData())
      this.editor.on('nodeMoved', () => this.saveData())
    } catch (error) {
      console.error("Error initializing Drawflow:", error)
      console.error("Stack trace:", error.stack)
    }
  }

  disconnect() {
    if (this.editor) {
      this.editor.clear()
    }
  }

  addInputNode() {
    console.log("Adding input node - button clicked!");
    console.log("Adding input node")
    if (!this.editor) {
      console.error("Editor not initialized")
      return
    }
    
    try {
      const html = `
        <div class="drawflow-node bg-blue-100 dark:bg-blue-900 border-2 border-blue-300 dark:border-blue-700 rounded-lg p-3">
          <div class="font-semibold text-blue-800 dark:text-blue-200">Input Node</div>
          <div class="text-sm text-blue-600 dark:text-blue-400 mt-1">Data source or trigger</div>
          <input type="text" class="w-full mt-2 p-1 text-xs border rounded dark:bg-gray-700 dark:text-white" placeholder="Input name">
        </div>
      `
      
      // Generate a random position to avoid overlapping nodes
      const x = Math.random() * 400 + 100
      const y = Math.random() * 300 + 100
      
      const nodeId = this.editor.addNode('input', 0, 1, x, y, 'input-node', {}, html)
      console.log("Input node created with ID:", nodeId)
      
      // Trigger auto-save after adding node
      this.saveData()
    } catch (error) {
      console.error("Error creating input node:", error)
      console.error("Stack trace:", error.stack)
    }
  }

  addProcessNode() {
    console.log("Adding process node - button clicked!")
    console.log("Editor exists:", !!this.editor)
    console.log("Editor state:", this.editor)
    
    if (!this.editor) {
      console.error("Editor not initialized")
      alert("Editor not initialized - check console")
      return
    }
    
    try {
      const html = `
        <div class="drawflow-node bg-green-100 dark:bg-green-900 border-2 border-green-300 dark:border-green-700 rounded-lg p-3">
          <div class="font-semibold text-green-800 dark:text-green-200">Process Node</div>
          <div class="text-sm text-green-600 dark:text-green-400 mt-1">Data processing or AI model</div>
          <input type="text" class="w-full mt-2 p-1 text-xs border rounded dark:bg-gray-700 dark:text-white" placeholder="Process name">
        </div>
      `
      
      // Generate a random position to avoid overlapping nodes
      const x = Math.random() * 400 + 100
      const y = Math.random() * 300 + 100
      
      const nodeId = this.editor.addNode('process', 1, 1, x, y, 'process-node', {}, html)
      console.log("Process node created with ID:", nodeId)
      alert(`Process node created with ID: ${nodeId}`)
      
      // Trigger auto-save after adding node
      this.saveData()
    } catch (error) {
      console.error("Error creating process node:", error)
      console.error("Stack trace:", error.stack)
      alert(`Error creating process node: ${error.message}`)
    }
  }

  addOutputNode() {
    console.log("Adding output node")
    if (!this.editor) {
      console.error("Editor not initialized")
      return
    }
    
    try {
      const html = `
        <div class="drawflow-node bg-purple-100 dark:bg-purple-900 border-2 border-purple-300 dark:border-purple-700 rounded-lg p-3">
          <div class="font-semibold text-purple-800 dark:text-purple-200">Output Node</div>
          <div class="text-sm text-purple-600 dark:text-purple-400 mt-1">Result or action</div>
          <input type="text" class="w-full mt-2 p-1 text-xs border rounded dark:bg-gray-700 dark:text-white" placeholder="Output name">
        </div>
      `
      
      // Generate a random position to avoid overlapping nodes
      const x = Math.random() * 400 + 100
      const y = Math.random() * 300 + 100
      
      const nodeId = this.editor.addNode('output', 1, 0, x, y, 'output-node', {}, html)
      console.log("Output node created with ID:", nodeId)
      
      // Trigger auto-save after adding node
      this.saveData()
    } catch (error) {
      console.error("Error creating output node:", error)
      console.error("Stack trace:", error.stack)
    }
  }

  addDecisionNode() {
    console.log("Adding decision node")
    if (!this.editor) {
      console.error("Editor not initialized")
      return
    }
    
    try {
      const html = `
        <div class="drawflow-node bg-yellow-100 dark:bg-yellow-900 border-2 border-yellow-300 dark:border-yellow-700 rounded-lg p-3">
          <div class="font-semibold text-yellow-800 dark:text-yellow-200">Decision Node</div>
          <div class="text-sm text-yellow-600 dark:text-yellow-400 mt-1">Conditional logic</div>
          <input type="text" class="w-full mt-2 p-1 text-xs border rounded dark:bg-gray-700 dark:text-white" placeholder="Condition">
        </div>
      `
      
      // Generate a random position to avoid overlapping nodes
      const x = Math.random() * 400 + 100
      const y = Math.random() * 300 + 100
      
      const nodeId = this.editor.addNode('decision', 1, 2, x, y, 'decision-node', {}, html)
      console.log("Decision node created with ID:", nodeId)
      
      // Trigger auto-save after adding node
      this.saveData()
    } catch (error) {
      console.error("Error creating decision node:", error)
      console.error("Stack trace:", error.stack)
    }
  }

  clearDiagram() {
    this.editor.clear()
    this.saveData()
  }

  exportDiagram() {
    const data = this.editor.export()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'diagram.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  saveData() {
    if (this.hasDataTarget && this.editor) {
      const data = this.editor.export()
      this.dataTarget.value = JSON.stringify(data)
      
      // Auto-save to server if we have a form
      const form = this.element.closest('form')
      if (form && form.dataset.autoSave === 'true') {
        this.debounceAutoSave()
      }
    }
  }

  debounceAutoSave() {
    clearTimeout(this.saveTimeout)
    this.saveTimeout = setTimeout(() => {
      const form = this.element.closest('form')
      if (form) {
        // Create a temporary submit to save without redirecting
        const formData = new FormData(form)
        fetch(form.action, {
          method: 'PATCH',
          body: formData,
          headers: {
            'X-CSRF-Token': document.querySelector('[name="csrf-token"]').content,
            'Accept': 'application/json'
          }
        }).then(response => {
          if (response.ok) {
            console.log('Diagram auto-saved successfully')
          }
        }).catch(error => {
          console.error('Auto-save failed:', error)
        })
      }
    }, 2000) // Auto-save after 2 seconds of inactivity
  }

  addInitialNodes() {
    // Add some example nodes for new diagrams
    this.addInputNode()
    this.addProcessNode()
    this.addOutputNode()
  }
}